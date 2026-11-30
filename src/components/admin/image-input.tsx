"use client";

import { useRef, useState } from "react";
import { uploadImage } from "@/app/admin/actions";

/** Image picker: upload a file (Supabase Storage / local) or paste a path or URL. */
export function ImageInput({ value, onChange, compact }: { value: string; onChange: (v: string) => void; compact?: boolean }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function upload(file: File) {
    setBusy(true);
    setError(null);
    const fd = new FormData();
    fd.append("file", file);
    const res = await uploadImage(fd);
    setBusy(false);
    if (res.url) onChange(res.url);
    else setError(res.error ?? "Upload failed.");
  }

  return (
    <div className={compact ? "flex gap-4" : "space-y-3"}>
      {value && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="" className={compact ? "h-16 w-28 shrink-0 rounded border border-line object-cover object-top" : "max-h-64 rounded-lg border border-line object-contain"} />
      )}
      <div className="flex-1 space-y-2">
        <div className="flex gap-2">
          <input className="field" value={value} onChange={(e) => onChange(e.target.value)} placeholder="/images/… or https://…" />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={busy}
            className="shrink-0 rounded-md border border-line px-3 text-sm hover:border-accent disabled:opacity-60"
          >
            {busy ? "Uploading…" : "Upload"}
          </button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) upload(f);
            e.target.value = "";
          }}
        />
        {error && <p className="text-sm text-danger">{error}</p>}
      </div>
    </div>
  );
}
