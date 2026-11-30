import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";

// POST /api/contact — stores the message in the database and, if Resend is
// configured, sends an e-mail notification.

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  body: z.string().trim().min(10).max(5000),
  website: z.string().optional(), // honeypot
  lang: z.enum(["en", "id"]).optional(),
});

const messages = {
  en: { name: "Enter your name.", email: "Enter a valid e-mail address.", body: "Write at least 10 characters.", company: "Keep this under 160 characters." },
  id: { name: "Isi nama Anda.", email: "Isi alamat e-mail yang valid.", body: "Tulis minimal 10 karakter.", company: "Maksimal 160 karakter." },
};

// Simple in-memory rate limit: 5 messages per IP per 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: Request) {
  const json = await req.json().catch(() => null);
  const parsed = schema.safeParse(json);
  const lang = json?.lang === "id" ? "id" : "en";

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]) as keyof (typeof messages)["en"];
      if (messages[lang][key]) fieldErrors[key] = messages[lang][key];
    }
    return NextResponse.json({ ok: false, fieldErrors }, { status: 400 });
  }

  const { website, name, email, company, body } = parsed.data;
  if (website) return NextResponse.json({ ok: true }); // bot: pretend success

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  await db.message.create({ data: { name, email, company: company || null, body } });
  await notify({ name, email, company, body }).catch((e) => console.error("Contact e-mail failed:", e));

  return NextResponse.json({ ok: true });
}

async function notify(m: { name: string; email: string; company?: string; body: string }) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: m.email,
      subject: `New portfolio message from ${m.name}`,
      text: `${m.name} <${m.email}>${m.company ? ` (${m.company})` : ""}\n\n${m.body}`,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}
