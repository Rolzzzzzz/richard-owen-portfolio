import Link from "next/link";
import { db } from "@/lib/db";

export default async function Overview() {
  const [projects, published, experiences, skills, messages, unread, latest] = await Promise.all([
    db.project.count(),
    db.project.count({ where: { published: true } }),
    db.experience.count(),
    db.skillGroup.count(),
    db.message.count(),
    db.message.count({ where: { read: false } }),
    db.message.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
  ]);

  const stats = [
    { label: "Projects", value: projects, note: `${published} published`, href: "/admin/projects" },
    { label: "Journey entries", value: experiences, note: "Experience and education", href: "/admin/experience" },
    { label: "Skill groups", value: skills, note: "Shown on the homepage", href: "/admin/skills" },
    { label: "Messages", value: messages, note: `${unread} unread`, href: "/admin/messages" },
  ];

  return (
    <div className="max-w-5xl">
      <h1 className="display text-5xl">Overview</h1>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="rounded-lg border border-line p-5 transition-colors hover:border-accent">
            <p className="text-sm text-muted">{s.label}</p>
            <p className="display mt-3 text-5xl">{s.value}</p>
            <p className="mt-2 text-sm text-muted">{s.note}</p>
          </Link>
        ))}
      </div>

      <h2 className="mt-14 text-lg">Latest messages</h2>
      {latest.length === 0 ? (
        <p className="mt-3 text-sm text-muted">No messages yet. They appear here when someone uses the contact form.</p>
      ) : (
        <ul className="mt-4 divide-y divide-line rounded-lg border border-line">
          {latest.map((m) => (
            <li key={m.id} className="flex items-start justify-between gap-4 p-4">
              <div className="min-w-0">
                <p className="text-sm">
                  {!m.read && <span className="mr-2 inline-block size-2 rounded-full bg-accent" />}
                  {m.name} <span className="text-muted">· {m.email}</span>
                </p>
                <p className="mt-1 truncate text-sm text-muted">{m.body}</p>
              </div>
              <time className="shrink-0 text-xs text-muted">{m.createdAt.toLocaleDateString("en-GB")}</time>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
