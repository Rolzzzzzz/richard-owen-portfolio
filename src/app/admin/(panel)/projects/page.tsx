import Image from "next/image";
import Link from "next/link";
import { db } from "@/lib/db";

export default async function ProjectsAdmin({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const { saved } = await searchParams;
  const projects = await db.project.findMany({ orderBy: { order: "asc" } });

  return (
    <div className="max-w-5xl">
      <div className="flex items-end justify-between gap-4">
        <h1 className="display text-5xl">Projects</h1>
        <Link href="/admin/projects/new" className="rounded-md bg-ink px-4 py-2 text-sm font-medium text-bg">
          New project
        </Link>
      </div>
      {saved && <p className="mt-4 text-sm text-accent">Project saved. The site is updated.</p>}

      {projects.length === 0 ? (
        <p className="mt-10 text-muted">No projects yet. Create one to show it on the homepage.</p>
      ) : (
        <ul className="mt-10 divide-y divide-line rounded-lg border border-line">
          {projects.map((p) => (
            <li key={p.id}>
              <Link href={`/admin/projects/${p.id}`} className="flex items-center gap-4 p-4 transition-colors hover:bg-surface">
                <div className="relative h-14 w-24 shrink-0 overflow-hidden rounded border border-line">
                  <Image src={p.cover} alt="" fill sizes="96px" className="object-cover object-top" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{p.title}</p>
                  <p className="truncate text-sm text-muted">{p.categoryEn}</p>
                </div>
                <span className="text-sm text-muted">Order {p.order}</span>
                <span className={"rounded-full px-2.5 py-0.5 text-xs " + (p.published ? "bg-accent text-accent-ink" : "border border-line text-muted")}>
                  {p.published ? "Published" : "Draft"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
