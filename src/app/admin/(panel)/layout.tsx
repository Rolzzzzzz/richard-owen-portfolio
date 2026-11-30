import Link from "next/link";
import { db } from "@/lib/db";
import { logout } from "../actions";
import { AdminNav } from "@/components/admin/admin-nav";

export const metadata = { title: "Admin", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const unread = await db.message.count({ where: { read: false } });
  return (
    <div className="min-h-[100svh] md:grid md:grid-cols-[240px_1fr]">
      <aside className="border-b border-line p-5 md:sticky md:top-0 md:h-[100svh] md:border-b-0 md:border-r">
        <div className="flex items-center justify-between md:block">
          <Link href="/admin" className="flex items-baseline gap-2">
            <span className="display text-3xl">R</span>
            <span className="text-sm text-muted">Admin</span>
          </Link>
          <form action={logout} className="md:hidden">
            <button className="text-sm text-muted hover:text-ink">Sign out</button>
          </form>
        </div>
        <AdminNav unread={unread} />
        <div className="mt-8 hidden space-y-2 text-sm md:block">
          <Link href="/" target="_blank" className="block text-muted hover:text-ink">
            View site ↗
          </Link>
          <form action={logout}>
            <button className="text-muted hover:text-ink">Sign out</button>
          </form>
        </div>
      </aside>
      <main className="p-5 md:p-10">{children}</main>
    </div>
  );
}
