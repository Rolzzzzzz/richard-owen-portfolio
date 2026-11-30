"use client";

import { useEffect } from "react";
import { motion } from "motion/react";

// True after the first page has hydrated. The very first render must match the
// server HTML (no cover), so the sweep only plays on in-app navigations.
let hydrated = false;

/** Runs on every navigation: a brass panel sweeps off the new page as it appears. */
export default function Template({ children }: { children: React.ReactNode }) {
  const animate = hydrated;
  useEffect(() => {
    hydrated = true;
  }, []);

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[65] origin-top bg-accent"
        initial={{ scaleY: animate ? 1 : 0 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        initial={animate ? { opacity: 0, y: 40 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      >
        {children}
      </motion.div>
    </>
  );
}
