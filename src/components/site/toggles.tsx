"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { motion } from "motion/react";
import { useLang } from "@/components/providers";

/** Theme switch. Where the browser supports View Transitions the new theme spreads out in a circle from the button. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useLang();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = !mounted || resolvedTheme === "dark";

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const next = isDark ? "light" : "dark";
    const apply = () => {
      document.documentElement.classList.toggle("dark", next === "dark");
      setTheme(next);
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduced) return apply();

    const x = e.clientX || window.innerWidth - 40;
    const y = e.clientY || 40;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const vt = document.startViewTransition(apply);
    vt.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 750, easing: "cubic-bezier(0.76, 0, 0.24, 1)" /* EASE_WIPE */, pseudoElement: "::view-transition-new(root)" },
      );
    });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? t.theme.toLight : t.theme.toDark}
      className="relative grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-accent"
    >
      <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden>
        <motion.circle
          cx="12"
          cy="12"
          r={5}
          fill="currentColor"
          initial={false}
          animate={{ r: isDark ? 5 : 6 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
        />
        {/* the "bite" that turns the sun into a moon */}
        <motion.circle
          cx="12"
          cy="12"
          r="6"
          className="fill-bg"
          initial={false}
          animate={{ cx: isDark ? 16 : 26, cy: isDark ? 8 : 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
        />
        <motion.g
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={false}
          animate={{ opacity: isDark ? 0 : 1, rotate: isDark ? -45 : 0, scale: isDark ? 0.6 : 1 }}
          style={{ originX: "12px", originY: "12px" }}
        >
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line key={a} x1="12" y1="1.8" x2="12" y2="3.6" transform={`rotate(${a} 12 12)`} />
          ))}
        </motion.g>
      </svg>
    </button>
  );
}

export function LangToggle() {
  const { lang, setLang, t } = useLang();
  return (
    <button
      type="button"
      onClick={() => setLang(lang === "en" ? "id" : "en")}
      aria-label={t.lang.switch}
      title={t.lang.switch}
      className="relative flex h-10 items-center rounded-full border border-line px-1 text-[13px] font-medium transition-colors hover:border-accent"
    >
      {(["en", "id"] as const).map((l) => (
        <span key={l} className="relative z-10 w-9 text-center uppercase">
          {lang === l && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-y-[-6px] inset-x-0 -z-10 rounded-full bg-ink"
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
            />
          )}
          <span className={lang === l ? "text-bg" : "text-muted"}>{l}</span>
        </span>
      ))}
    </button>
  );
}
