"use client";

import { useActionState, useEffect, useRef } from "react";
import type { Experience, SkillGroup } from "@prisma/client";
import { saveExperience, saveSkillGroup } from "@/app/admin/actions";

function Status({ state, pending }: { state: { ok?: boolean; error?: string; message?: string } | undefined; pending: boolean }) {
  return (
    <div className="flex items-center gap-4">
      <button disabled={pending} className="h-10 rounded-md bg-ink px-5 text-sm font-medium text-bg disabled:opacity-60">
        {pending ? "Saving…" : "Save"}
      </button>
      {state?.error && <p className="text-sm text-danger">{state.error}</p>}
      {state?.ok && <p className="text-sm text-accent">{state.message}</p>}
    </div>
  );
}

export function ExperienceForm({ item, nextOrder = 1 }: { item: Experience | null; nextOrder?: number }) {
  const [state, action, pending] = useActionState(saveExperience, undefined);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state?.ok && !item) ref.current?.reset();
  }, [state, item]);

  return (
    <form ref={ref} action={action} className="space-y-3">
      <input type="hidden" name="id" value={item?.id ?? ""} />
      <div className="grid gap-3 sm:grid-cols-3">
        <select name="kind" defaultValue={item?.kind ?? "work"} className="field">
          <option value="work">Experience</option>
          <option value="education">Education</option>
        </select>
        <input name="org" defaultValue={item?.org} placeholder="Organisation" className="field" required />
        <input name="location" defaultValue={item?.location ?? ""} placeholder="Location" className="field" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="titleEn" defaultValue={item?.titleEn} placeholder="Title (EN)" className="field" required />
        <input name="titleId" defaultValue={item?.titleId} placeholder="Title (ID)" className="field" required />
        <input name="periodEn" defaultValue={item?.periodEn} placeholder="Period (EN), e.g. 2024 – present" className="field" />
        <input name="periodId" defaultValue={item?.periodId} placeholder="Period (ID), e.g. 2024 – sekarang" className="field" />
        <textarea name="detailsEn" defaultValue={item?.detailsEn} rows={4} placeholder="Details (EN), one per line" className="field" />
        <textarea name="detailsId" defaultValue={item?.detailsId} rows={4} placeholder="Details (ID), one per line" className="field" />
      </div>
      <label className="flex items-center gap-2 text-sm text-muted">
        Order
        <input name="order" type="number" defaultValue={item?.order ?? nextOrder} className="field w-24" />
      </label>
      <Status state={state} pending={pending} />
    </form>
  );
}

export function SkillForm({ item, nextOrder = 1 }: { item: SkillGroup | null; nextOrder?: number }) {
  const [state, action, pending] = useActionState(saveSkillGroup, undefined);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state?.ok && !item) ref.current?.reset();
  }, [state, item]);

  return (
    <form ref={ref} action={action} className="space-y-3">
      <input type="hidden" name="id" value={item?.id ?? ""} />
      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_100px]">
        <input name="nameEn" defaultValue={item?.nameEn} placeholder="Group name (EN)" className="field" required />
        <input name="nameId" defaultValue={item?.nameId} placeholder="Group name (ID)" className="field" required />
        <input name="order" type="number" defaultValue={item?.order ?? nextOrder} className="field" aria-label="Order" />
      </div>
      <input name="items" defaultValue={item?.items} placeholder="Skills, separated by commas" className="field" required />
      <Status state={state} pending={pending} />
    </form>
  );
}
