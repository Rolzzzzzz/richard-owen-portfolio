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

  const site = siteUrl();
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: m.email, // "Reply" in your mail app answers the sender directly
      subject: `New message from ${m.name}${m.company ? ` (${m.company})` : ""}`,
      text: [
        `${m.name} <${m.email}>${m.company ? `, ${m.company}` : ""}`,
        "",
        m.body,
        "",
        `Reply to this e-mail to answer ${m.name}.`,
        `All messages: ${site}/admin/messages`,
      ].join("\n"),
      html: emailHtml(m, site),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

function siteUrl() {
  const env = process.env.NEXT_PUBLIC_SITE_URL;
  if (env && !env.includes("localhost")) return env.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return env ?? "http://localhost:3000";
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Notification e-mail in the portfolio's colours (inline styles: mail apps ignore <style>). */
function emailHtml(m: { name: string; email: string; company?: string; body: string }, site: string) {
  const replyHref = `mailto:${encodeURIComponent(m.email)}?subject=${encodeURIComponent("Re: your message on my portfolio")}`;
  return `<!doctype html>
<html><body style="margin:0;padding:0;background:#eef0ec;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef0ec;padding:32px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #c9d0c9;border-radius:12px;">
  <tr><td style="background:#0f1b18;border-radius:12px 12px 0 0;padding:22px 28px;">
    <span style="font-family:Georgia,'Times New Roman',serif;font-size:22px;color:#ece8df;">New message from your portfolio</span>
  </td></tr>
  <tr><td style="padding:26px 28px 8px;font-family:Arial,Helvetica,sans-serif;color:#13201c;">
    <p style="margin:0;font-size:18px;font-weight:bold;">${esc(m.name)}</p>
    <p style="margin:4px 0 0;font-size:14px;color:#5b6862;">
      <a href="mailto:${esc(m.email)}" style="color:#8a6b2e;text-decoration:none;">${esc(m.email)}</a>${m.company ? ` &middot; ${esc(m.company)}` : ""}
    </p>
    <div style="margin:20px 0 0;padding:16px 18px;background:#f5f6f2;border-left:3px solid #8a6b2e;font-size:15px;line-height:1.6;white-space:pre-wrap;">${esc(m.body)}</div>
  </td></tr>
  <tr><td style="padding:20px 28px 28px;font-family:Arial,Helvetica,sans-serif;">
    <a href="${replyHref}" style="display:inline-block;background:#13201c;color:#ece8df;text-decoration:none;font-size:14px;padding:11px 20px;border-radius:999px;">Reply to ${esc(m.name)}</a>
    <a href="${site}/admin/messages" style="display:inline-block;margin-left:10px;color:#8a6b2e;text-decoration:none;font-size:14px;padding:11px 4px;">Open all messages</a>
  </td></tr>
</table>
<p style="margin:16px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#5b6862;">Sent by the contact form on ${esc(site.replace(/^https?:\/\//, ""))}</p>
</td></tr></table>
</body></html>`;
}
