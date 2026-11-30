import { LoginForm } from "@/components/admin/login-form";

export const metadata = { title: "Admin sign in", robots: { index: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <main className="grid min-h-[100svh] place-items-center px-5">
      <div className="w-full max-w-sm">
        <p className="display text-6xl">R</p>
        <h1 className="mt-6 text-2xl">Portfolio admin</h1>
        <p className="mt-2 text-sm text-muted">Sign in to edit projects, the timeline, skills, and read messages.</p>
        <LoginForm next={next ?? "/admin"} />
      </div>
    </main>
  );
}
