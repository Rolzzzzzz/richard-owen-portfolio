import { db } from "./db";
import { pick, type Lang } from "./i18n";

export type GalleryItem = { src: string; kind?: "desktop" | "mobile"; captionEn?: string; captionId?: string };

export function parseGallery(raw: string): GalleryItem[] {
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

export const splitList = (s: string) =>
  s
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);

/** Project shaped for the public site in one language. */
export type ProjectView = Awaited<ReturnType<typeof getProjects>>[number];

function view(p: Awaited<ReturnType<typeof db.project.findMany>>[number], lang: Lang) {
  return {
    slug: p.slug,
    title: p.title,
    category: pick(lang, p.categoryEn, p.categoryId),
    summary: pick(lang, p.summaryEn, p.summaryId),
    context: pick(lang, p.contextEn, p.contextId),
    role: pick(lang, p.roleEn, p.roleId),
    impact: pick(lang, p.impactEn, p.impactId),
    learned: pick(lang, p.learnedEn, p.learnedId),
    stack: splitList(p.stack),
    liveUrl: p.liveUrl,
    repoUrl: p.repoUrl,
    cover: p.cover,
    year: p.year,
    gallery: parseGallery(p.gallery).map((g) => ({
      src: g.src,
      kind: g.kind ?? "desktop",
      caption: pick(lang, g.captionEn ?? "", g.captionId ?? ""),
    })),
  };
}

export async function getProjects(lang: Lang) {
  const rows = await db.project.findMany({ where: { published: true }, orderBy: { order: "asc" } });
  return rows.map((p) => view(p, lang));
}

export async function getExperiences(lang: Lang) {
  const rows = await db.experience.findMany({ orderBy: { order: "asc" } });
  return rows.map((e) => ({
    id: e.id,
    kind: e.kind as "work" | "education",
    title: pick(lang, e.titleEn, e.titleId),
    org: e.org,
    location: e.location,
    period: pick(lang, e.periodEn, e.periodId),
    details: pick(lang, e.detailsEn, e.detailsId)
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean),
  }));
}

export async function getSkillGroups(lang: Lang) {
  const rows = await db.skillGroup.findMany({ orderBy: { order: "asc" } });
  return rows.map((s) => ({ id: s.id, name: pick(lang, s.nameEn, s.nameId), items: splitList(s.items) }));
}
