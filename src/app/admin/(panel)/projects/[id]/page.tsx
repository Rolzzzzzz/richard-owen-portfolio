import { notFound } from "next/navigation";
import Link from "next/link";
import { db } from "@/lib/db";
import { ProjectForm } from "@/components/admin/project-form";
import { deleteProject } from "../../../actions";
import { ConfirmButton } from "@/components/admin/confirm-button";

export default async function EditProject({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === "new";
  const project = isNew ? null : await db.project.findUnique({ where: { id } });
  if (!isNew && !project) notFound();
  const count = await db.project.count();

  return (
    <div className="max-w-4xl">
      <Link href="/admin/projects" className="text-sm text-muted hover:text-ink">
        ← Projects
      </Link>
      <div className="mt-4 flex items-end justify-between gap-4">
        <h1 className="display text-5xl">{project ? project.title : "New project"}</h1>
        {project && (
          <form action={deleteProject}>
            <input type="hidden" name="id" value={project.id} />
            <ConfirmButton message={`Delete "${project.title}"? This cannot be undone.`}>Delete project</ConfirmButton>
          </form>
        )}
      </div>
      <ProjectForm project={project} nextOrder={count + 1} />
    </div>
  );
}
