"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/experience", label: "Journey" },
  { href: "/admin/skills", label: "Skills" },
  { href: "/admin/messages", label: "Messages" },
];

export function AdminNav({ unread }: { unread: number }) {
  const path = usePathname();
  return (
    <nav className="mt-6 flex gap-1 overflow-x-auto md:mt-10 md:flex-col">
      {items.map((i) => {
        const active = i.href === "/admin" ? path === "/admin" : path.startsWith(i.href);
        return (
          <Link
            key={i.href}
            href={i.href}
            className={
              "flex items-center justify-between whitespace-nowrap rounded-md px-3 py-2 text-sm transition-colors " +
              (active ? "bg-surface text-ink" : "text-muted hover:text-ink")
            }
          >
            {i.label}
            {i.label === "Messages" && unread > 0 && (
              <span className="ml-2 rounded-full bg-accent px-2 text-xs leading-5 text-accent-ink">{unread}</span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
