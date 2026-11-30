import { createClient } from "@supabase/supabase-js";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const BUCKET = "portfolio-media";

/**
 * Saves an uploaded image and returns its public URL.
 * - With SUPABASE_URL + SUPABASE_SECRET_KEY set → Supabase Storage bucket "portfolio-media" (works on Vercel).
 * - Otherwise → /public/uploads on this machine (local development only).
 */
export async function saveImage(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("Only image files can be uploaded.");
  if (file.size > 8 * 1024 * 1024) throw new Error("Images must be 8 MB or smaller.");

  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const bytes = Buffer.from(await file.arrayBuffer());

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (url && key) {
    const supabase = createClient(url, key, { auth: { persistSession: false } });
    const { error } = await supabase.storage.from(BUCKET).upload(`projects/${name}`, bytes, { contentType: file.type, upsert: false });
    if (error) throw new Error(`Upload failed: ${error.message}`);
    return supabase.storage.from(BUCKET).getPublicUrl(`projects/${name}`).data.publicUrl;
  }

  if (process.env.VERCEL) {
    // Vercel's file system is read-only, so local uploads cannot work there.
    throw new Error("Image upload needs SUPABASE_SECRET_KEY in Vercel's environment variables. Or paste an image URL instead.");
  }

  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, name), bytes);
  return `/uploads/${name}`;
}
