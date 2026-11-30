"use client";

import { useRef, useState } from "react";
import { uploadImage } from "@/app/admin/actions";

const MAX_SIDE = 2400; // px, plenty for a full-width screenshot on a retina screen
const KEEP_UNDER = 1.5 * 1024 * 1024; // files already this small and this size are sent as they are

/**
 * Resizes and re-encodes large images in the browser before upload (WebP, longest side 2400px).
 * Vercel refuses request bodies over 4.5 MB, and smaller files also make the site load faster.
 * GIFs and SVGs are sent untouched (animation / vector would be lost).
 */
async function shrink(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp|avif)$/.test(file.type)) return file;
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  if (scale === 1 && file.size <= KEEP_UNDER) {
    bitmap.close();
    return file;
  }
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", 0.86));
  if (!blob || blob.size >= file.size) return file;
  return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".webp", { type: "image/webp" });
}

/** Image picker: upload a file (Supabase Storage / local) or paste a path or URL. */
export function ImageInput({ value, onChange, compact }: { value: string; onChange: (v: string) => void; compact?: boolean }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function upload(file: File) {
    setBusy(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("file", await shrink(file));
      const res = await uploadImage(fd);
      if (res.url) onChange(res.url);
      else setError(res.error ?? "Upload failed.");
    } catch {
      setError("Upload failed. Try a smaller image, or paste an image URL.");
    } finally {
      setBusy(false);
    }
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
