import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-start justify-center px-5 md:px-10">
      <p className="display text-[clamp(6rem,24vw,22rem)]">404</p>
      <p className="mt-4 max-w-[40ch] text-muted">This page doesn&apos;t exist. It may have been moved or renamed.</p>
      <Link href="/" className="link-draw mt-8 text-lg">
        Go to the homepage
      </Link>
    </main>
  );
}
