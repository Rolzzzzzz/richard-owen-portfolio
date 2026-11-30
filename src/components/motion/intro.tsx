"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { animate, motion, AnimatePresence, useMotionValue, useTransform } from "motion/react";
import { EASE, EASE_WIPE } from "./primitives";

/**
 * The page-load sequence. On the first visit of a browser session a short
 * counter runs while fonts and the portrait load, then the curtain lifts and
 * the hero starts its own reveal (via useIntroDone()).
 */
const IntroContext = createContext(true);
export const useIntroDone = () => useContext(IntroContext);

export function Intro({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<"checking" | "playing" | "done">("checking");

  useEffect(() => {
    const seen = sessionStorage.getItem("intro-seen");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) setPhase("done");
    else {
      sessionStorage.setItem("intro-seen", "1");
      setPhase("playing");
    }
  }, []);

  return (
    <IntroContext.Provider value={phase === "done"}>
      {children}
      <AnimatePresence>{phase !== "done" && <Curtain playing={phase === "playing"} onDone={() => setPhase("done")} />}</AnimatePresence>
    </IntroContext.Provider>
  );
}

function Curtain({ playing, onDone }: { playing: boolean; onDone: () => void }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => String(Math.round(v)).padStart(3, "0"));
  const bar = useTransform(count, [0, 100], ["0%", "100%"]);

  useEffect(() => {
    if (!playing) return;
    const controls = animate(count, 100, {
      duration: 1.6,
      ease: EASE_WIPE,
      onComplete: () => setTimeout(onDone, 250),
    });
    return () => controls.stop();
  }, [playing, count, onDone]);

  return (
    <motion.div
      data-intro-curtain
      className="fixed inset-0 z-[80] flex flex-col justify-between bg-bg p-6 md:p-10"
      initial={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 1, ease: EASE_WIPE }}
    >
      <div className="flex justify-between text-sm text-muted">
        <span>Richard Owen Lesmana</span>
        <span>Portfolio 2026</span>
      </div>
      <div className="overflow-hidden">
        <motion.p
          className="display text-[clamp(4rem,18vw,16rem)] text-ink tabular-nums"
          initial={{ y: "100%" }}
          animate={{ y: playing ? "0%" : "100%" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <motion.span>{rounded}</motion.span>
        </motion.p>
      </div>
      <div className="h-px w-full bg-line">
        <motion.div className="h-px bg-accent" style={{ width: bar }} />
      </div>
    </motion.div>
  );
}
