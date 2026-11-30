"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/lib/db";
import { createSession, safeEqual, SESSION_COOKIE, verifySession } from "@/lib/auth";
import { saveImage } from "@/lib/storage";

export type FormState = { ok?: boolean; error?: string; message?: string } | undefined;

/** Every mutating action re-checks the session (middleware alone is not enough for server actions). */
async function requireAdmin() {
  const ok = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!ok) redirect("/admin/login");
}

function refreshSite() {
  revalidatePath("/", "layout");
}

const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();

// ── Auth ───────────────────────────────────────────────────────────────

export async function login(_: FormState, fd: FormData): Promise<FormState> {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return { error: "ADMIN_PASSWORD is not set in .env." };
  await new Promise((r) => setTimeout(r, 400)); // slow down guessing
  if (!safeEqual(str(fd, "password"), expected)) return { error: "That password is not correct." };

  const { token, maxAge } = await createSession();
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge,
  });
  const next = str(fd, "next");
  redirect(next.startsWith("/admin") ? next : "/admin");
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}

// ── Projects ───────────────────────────────────────────────────────────

const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug: lowercase letters, numbers and dashes only."),
  title: z.string().min(1, "Title is required."),
  categoryEn: z.string().min(1, "Category (EN) is required."),
  categoryId: z.string().min(1, "Category (ID) is required."),
  summaryEn: z.string().min(1, "Summary (EN) is required."),
  summaryId: z.string().min(1, "Summary (ID) is required."),
  contextEn: z.string(),
  contextId: z.string(),
  roleEn: z.string(),
  roleId: z.string(),
  impactEn: z.string(),
  impactId: z.string(),
  learnedEn: z.string(),
  learnedId: z.string(),
  stack: z.string(),
  liveUrl: z.string().url("Live URL must be a full URL.").or(z.literal("")),
  repoUrl: z.string().url("Repository URL must be a full URL.").or(z.literal("")),
  cover: z.string().min(1, "Add a cover image."),
  gallery: z.string(),
  year: z.string(),
  order: z.coerce.number().int(),
  published: z.boolean(),
});

export async function saveProject(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = str(fd, "id");
  const raw = Object.fromEntries(
    Object.keys(projectSchema.shape)
      .filter((k) => k !== "published")
      .map((k) => [k, str(fd, k)]),
  );
  const parsed = projectSchema.safeParse({ ...raw, published: fd.get("published") === "on" });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  try {
    JSON.parse(parsed.data.gallery || "[]");
  } catch {
    return { error: "Gallery data is not valid." };
  }
  const data = { ...parsed.data, liveUrl: parsed.data.liveUrl || null, repoUrl: parsed.data.repoUrl || null };

  try {
    if (id) await db.project.update({ where: { id }, data });
    else await db.project.create({ data });
  } catch (e) {
    if (String(e).includes("Unique constraint")) return { error: "Another project already uses this slug." };
    throw e;
  }
  refreshSite();
  redirect("/admin/projects?saved=1");
}

export async function deleteProject(fd: FormData) {
  await requireAdmin();
  await db.project.delete({ where: { id: str(fd, "id") } });
  refreshSite();
  redirect("/admin/projects");
}

export async function uploadImage(fd: FormData): Promise<{ url?: string; error?: string }> {
  await requireAdmin();
  const file = fd.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "Choose an image first." };
  try {
    return { url: await saveImage(file) };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Upload failed." };
  }
}

// ── Experience ─────────────────────────────────────────────────────────

const experienceSchema = z.object({
  kind: z.enum(["work", "education"]),
  titleEn: z.string().min(1, "Title (EN) is required."),
  titleId: z.string().min(1, "Title (ID) is required."),
  org: z.string().min(1, "Organisation is required."),
  location: z.string(),
  periodEn: z.string(),
  periodId: z.string(),
  detailsEn: z.string(),
  detailsId: z.string(),
  order: z.coerce.number().int(),
});

export async function saveExperience(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = str(fd, "id");
  const parsed = experienceSchema.safeParse(Object.fromEntries(Object.keys(experienceSchema.shape).map((k) => [k, str(fd, k)])));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const data = { ...parsed.data, location: parsed.data.location || null };
  if (id) await db.experience.update({ where: { id }, data });
  else await db.experience.create({ data });
  refreshSite();
  return { ok: true, message: "Saved." };
}

export async function deleteExperience(fd: FormData) {
  await requireAdmin();
  await db.experience.delete({ where: { id: str(fd, "id") } });
  refreshSite();
}

// ── Skills ─────────────────────────────────────────────────────────────

const skillSchema = z.object({
  nameEn: z.string().min(1, "Name (EN) is required."),
  nameId: z.string().min(1, "Name (ID) is required."),
  items: z.string().min(1, "Add at least one skill."),
  order: z.coerce.number().int(),
});

export async function saveSkillGroup(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = str(fd, "id");
  const parsed = skillSchema.safeParse(Object.fromEntries(Object.keys(skillSchema.shape).map((k) => [k, str(fd, k)])));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  if (id) await db.skillGroup.update({ where: { id }, data: parsed.data });
  else await db.skillGroup.create({ data: parsed.data });
  refreshSite();
  return { ok: true, message: "Saved." };
}

export async function deleteSkillGroup(fd: FormData) {
  await requireAdmin();
  await db.skillGroup.delete({ where: { id: str(fd, "id") } });
  refreshSite();
}

// ── Messages ───────────────────────────────────────────────────────────

export async function toggleRead(fd: FormData) {
  await requireAdmin();
  const id = str(fd, "id");
  const m = await db.message.findUnique({ where: { id } });
  if (m) await db.message.update({ where: { id }, data: { read: !m.read } });
  revalidatePath("/admin", "layout");
}

export async function deleteMessage(fd: FormData) {
  await requireAdmin();
  await db.message.delete({ where: { id: str(fd, "id") } });
  revalidatePath("/admin", "layout");
}
