"use client";

import { useEffect } from "react";

// True after the first page has hydrated. The very first render must match the
// server HTML (no cover), so the sweep only plays on in-app navigations.
let hydrated = false;

/**
 * Runs on every navigation: a brass panel lifts off the new page as it appears.
 * Both animations are plain CSS (transform/opacity, see `.page-sweep` and
 * `.page-enter` in globals.css), so the GPU runs them and they stay smooth while
 * the browser is busy rendering the incoming page.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const animate = hydrated;
  useEffect(() => {
    hydrated = true;
  }, []);

  return (
    <>
      {animate && <div aria-hidden className="page-sweep" />}
      <div className={animate ? "page-enter" : undefined}>{children}</div>
    </>
  );
}
