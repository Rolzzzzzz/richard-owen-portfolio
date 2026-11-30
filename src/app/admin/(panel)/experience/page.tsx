import { db } from "@/lib/db";
import { ExperienceForm } from "@/components/admin/simple-forms";
import { deleteExperience } from "../../actions";
import { ConfirmButton } from "@/components/admin/confirm-button";

export default async function ExperienceAdmin() {
  const items = await db.experience.findMany({ orderBy: { order: "asc" } });
  return (
    <div className="max-w-4xl">
      <h1 className="display text-5xl">Journey</h1>
      <p className="mt-2 text-sm text-muted">Experience and education shown on the timeline. Put one bullet point per line in Details.</p>

      <div className="mt-10 space-y-4">
        {items.map((e) => (
          <details key={e.id} className="group rounded-lg border border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4">
              <span>
                {e.titleEn} <span className="text-muted">· {e.org}</span>
              </span>
              <span className="text-sm text-muted group-open:hidden">Edit</span>
            </summary>
            <div className="border-t border-line p-4">
              <ExperienceForm item={e} />
              <form action={deleteExperience} className="mt-4">
                <input type="hidden" name="id" value={e.id} />
                <ConfirmButton message={`Delete "${e.titleEn}"?`}>Delete entry</ConfirmButton>
              </form>
            </div>
          </details>
        ))}
      </div>

      <h2 className="mt-14 text-lg">Add an entry</h2>
      <div className="mt-4 rounded-lg border border-dashed border-line p-4">
        <ExperienceForm item={null} nextOrder={items.length + 1} />
      </div>
    </div>
  );
}
