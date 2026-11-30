import { NextResponse } from "next/server";
import { getProjects } from "@/lib/content";

// GET /api/projects?lang=en|id — public, read-only JSON of published projects.
export async function GET(req: Request) {
  const lang = new URL(req.url).searchParams.get("lang") === "id" ? "id" : "en";
  return NextResponse.json(await getProjects(lang));
}
