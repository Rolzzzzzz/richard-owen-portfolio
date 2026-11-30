"use client";

import { useActionState, useState } from "react";
import type { Project } from "@prisma/client";
import { saveProject } from "@/app/admin/actions";
import { ImageInput } from "./image-input";

type GalleryRow = { src: string; kind: "desktop" | "mobile"; captionEn: string; captionId: string };

export function ProjectForm({ project, nextOrder }: { project: Project | null; nextOrder: number }) {
  const [state, action, pending] = useActionState(saveProject, undefined);
  const [cover, setCover] = useState(project?.cover ?? "");
  const [gallery, setGallery] = useState<GalleryRow[]>(() => {
    try {
      return JSON.parse(project?.gallery ?? "[]");
    } catch {
      return [];
    }
  });

  const v = (k: keyof Project) => (project?.[k] as string | null | undefined) ?? "";
  const update = (i: number, patch: Partial<GalleryRow>) => setGallery((g) => g.map((r, j) => (j === i ? { ...r, ...patch } : r)));

  return (
    <form action={action} className="mt-10 space-y-10">
      <input type="hidden" name="id" value={project?.id ?? ""} />
      <input type="hidden" name="cover" value={cover} />
      <input type="hidden" name="gallery" value={JSON.stringify(gallery)} />

      <Group title="Basics">
        <div className="grid gap-4 sm:grid-cols-2">
          <Text name="title" label="Title" defaultValue={v("title")} required />
          <Text name="slug" label="URL slug" hint="Used in /work/your-slug" defaultValue={v("slug")} required />
          <Text name="year" label="Year" defaultValue={v("year") || String(new Date().getFullYear())} />
          <Text name="order" label="Order on homepage" type="number" defaultValue={String(project?.order ?? nextOrder)} />
          <Text name="liveUrl" label="Live URL" defaultValue={v("liveUrl")} placeholder="https://" />
          <Text name="repoUrl" label="Repository URL" defaultValue={v("repoUrl")} placeholder="https://github.com/…" />
        </div>
        <Text name="stack" label="Built with" hint="Comma separated, e.g. React, TypeScript, Firebase" defaultValue={v("stack")} />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="published" defaultChecked={project?.published ?? true} className="size-4 accent-[var(--accent)]" />
          Published (visible on the site)
        </label>
      </Group>

      <Group title="Text (English / Bahasa Indonesia)">
        <Pair name="category" label="Category" project={project} />
        <Pair name="context" label="Context" hint="e.g. Group project, front-end developer" project={project} />
        <Pair name="summary" label="Summary" project={project} long />
        <Pair name="role" label="My role" project={project} long />
        <Pair name="impact" label="What it does" project={project} long />
        <Pair name="learned" label="What I learned" project={project} long />
      </Group>

      <Group title="Cover image">
        <ImageInput value={cover} onChange={setCover} />
      </Group>

      <Group title="Gallery">
        {gallery.length === 0 && <p className="text-sm text-muted">No gallery images. Add screenshots to show the project in detail.</p>}
        <ul className="space-y-4">
          {gallery.map((g, i) => (
            <li key={i} className="space-y-3 rounded-lg border border-line p-4">
              <ImageInput value={g.src} onChange={(src) => update(i, { src })} compact />
              <div className="grid gap-3 sm:grid-cols-[140px_1fr_1fr]">
                <select value={g.kind} onChange={(e) => update(i, { kind: e.target.value as GalleryRow["kind"] })} className="field">
                  <option value="desktop">Desktop</option>
                  <option value="mobile">Mobile</option>
                </select>
                <input className="field" placeholder="Caption (EN)" value={g.captionEn} onChange={(e) => update(i, { captionEn: e.target.value })} />
                <input className="field" placeholder="Caption (ID)" value={g.captionId} onChange={(e) => update(i, { captionId: e.target.value })} />
              </div>
              <div className="flex gap-3 text-sm">
                <button type="button" disabled={i === 0} onClick={() => setGallery((x) => swap(x, i, i - 1))} className="text-muted hover:text-ink disabled:opacity-30">
                  Move up
                </button>
                <button
                  type="button"
                  disabled={i === gallery.length - 1}
                  onClick={() => setGallery((x) => swap(x, i, i + 1))}
                  className="text-muted hover:text-ink disabled:opacity-30"
                >
                  Move down
                </button>
                <button type="button" onClick={() => setGallery((x) => x.filter((_, j) => j !== i))} className="ml-auto text-danger">
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setGallery((g) => [...g, { src: "", kind: "desktop", captionEn: "", captionId: "" }])}
          className="rounded-md border border-line px-3 py-1.5 text-sm hover:border-accent"
        >
          Add image
        </button>
      </Group>

      <div className="sticky bottom-0 -mx-5 flex items-center gap-4 border-t border-line bg-bg/90 px-5 py-4 backdrop-blur md:-mx-10 md:px-10">
        <button disabled={pending} className="h-11 rounded-md bg-ink px-6 text-sm font-medium text-bg disabled:opacity-60">
          {pending ? "Saving…" : project ? "Save changes" : "Create project"}
        </button>
        {state?.error && <p className="text-sm text-danger">{state.error}</p>}
      </div>
    </form>
  );
}

function swap<T>(arr: T[], a: number, b: number) {
  const c = [...arr];
  [c[a], c[b]] = [c[b], c[a]];
  return c;
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="space-y-4">
      <legend className="mb-4 w-full border-b border-line pb-2 text-lg">{title}</legend>
      {children}
    </fieldset>
  );
}

function Text({ label, hint, ...props }: { label: string; hint?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm text-muted">{label}</span>
      <input className="field" {...props} />
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

function Pair({ name, label, hint, project, long }: { name: string; label: string; hint?: string; project: Project | null; long?: boolean }) {
  const get = (k: string) => ((project as Record<string, unknown> | null)?.[k] as string) ?? "";
  return (
    <div>
      <p className="mb-1.5 text-sm text-muted">
        {label}
        {hint && <span className="ml-2 text-xs">({hint})</span>}
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {(["En", "Id"] as const).map((suffix) =>
          long ? (
            <textarea key={suffix} name={name + suffix} defaultValue={get(name + suffix)} rows={4} placeholder={suffix === "En" ? "English" : "Bahasa Indonesia"} className="field" />
          ) : (
            <input key={suffix} name={name + suffix} defaultValue={get(name + suffix)} placeholder={suffix === "En" ? "English" : "Bahasa Indonesia"} className="field" />
          ),
        )}
      </div>
    </div>
  );
}
