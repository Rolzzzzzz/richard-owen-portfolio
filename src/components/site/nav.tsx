"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useLang } from "@/components/providers";
import { scrollToTarget } from "@/components/motion/smooth-scroll";
import { LangToggle, ThemeToggle } from "./toggles";
import { profile } from "@/lib/profile";
import { EASE, EASE_WIPE } from "@/components/motion/primitives";

const SECTIONS = ["work", "about", "journey", "contact"] as const;

export function Nav() {
  const { t } = useLang();
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Hide while scrolling down, come back on the slightest scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 160 && !open);
    setScrolled(y > 24);
  });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [open]);

  function go(e: React.MouseEvent, id: string) {
    if (pathname !== "/") return; // let the link navigate to /#id
    e.preventDefault();
    setOpen(false);
    scrollToTarget(`#${id}`);
    history.replaceState(null, "", `#${id}`);
  }

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div
          className={
            "mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 transition-[background,backdrop-filter] duration-500 md:px-10 " +
            (scrolled && !open ? "bg-bg/75 backdrop-blur-md" : "")
          }
        >
          <Link href="/" aria-label="Richard Owen Lesmana, home" className="group flex items-baseline gap-2">
            <span className="display text-[28px] leading-none">R</span>
            <span className="hidden text-sm text-muted transition-colors group-hover:text-ink sm:inline">Richard Owen Lesmana</span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {SECTIONS.map((id) => (
              <Link key={id} href={`/#${id}`} onClick={(e) => go(e, id)} className="link-draw text-[15px]">
                {t.nav[id]}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LangToggle />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? t.menu.close : t.menu.open}
              className="grid size-10 place-items-center rounded-full border border-line md:hidden"
            >
              <span className="relative block h-3 w-4">
                <motion.span className="absolute left-0 top-0 h-px w-4 bg-ink" animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }} />
                <motion.span className="absolute bottom-0 left-0 h-px w-4 bg-ink" animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-between bg-bg px-5 pb-8 pt-28 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EASE_WIPE }}
          >
            <nav aria-label="Mobile" className="flex flex-col gap-2">
              {SECTIONS.map((id, i) => (
                <div key={id} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.06 }}
                  >
                    <Link href={`/#${id}`} onClick={(e) => go(e, id)} className="display block text-6xl">
                      {t.nav[id]}
                    </Link>
                  </motion.div>
                </div>
              ))}
            </nav>
            <motion.div
              className="flex flex-col gap-1 text-sm text-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
              exit={{ opacity: 0 }}
            >
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={profile.cv} download className="text-accent">
                {t.nav.cv}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
