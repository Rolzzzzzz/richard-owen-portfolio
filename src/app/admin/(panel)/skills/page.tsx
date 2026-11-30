import { db } from "@/lib/db";
import { SkillForm } from "@/components/admin/simple-forms";
import { deleteSkillGroup } from "../../actions";
import { ConfirmButton } from "@/components/admin/confirm-button";

export default async function SkillsAdmin() {
  const groups = await db.skillGroup.findMany({ orderBy: { order: "asc" } });
  return (
    <div className="max-w-4xl">
      <h1 className="display text-5xl">Skills</h1>
      <p className="mt-2 text-sm text-muted">Each group becomes a column on the homepage. Separate skills with commas.</p>

      <div className="mt-10 space-y-4">
        {groups.map((g) => (
          <div key={g.id} className="rounded-lg border border-line p-4">
            <SkillForm item={g} />
            <form action={deleteSkillGroup} className="mt-3">
              <input type="hidden" name="id" value={g.id} />
              <ConfirmButton message={`Delete the "${g.nameEn}" group?`}>Delete group</ConfirmButton>
            </form>
          </div>
        ))}
      </div>

      <h2 className="mt-14 text-lg">Add a group</h2>
      <div className="mt-4 rounded-lg border border-dashed border-line p-4">
        <SkillForm item={null} nextOrder={groups.length + 1} />
      </div>
    </div>
  );
}
