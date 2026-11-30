"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useLang } from "@/components/providers";
import { profile } from "@/lib/profile";
import { scrollToTarget } from "@/components/motion/smooth-scroll";
import { EmailLink } from "@/components/site/email-link";

/** Closing wordmark that rises into place as the page ends. */
export function Footer() {
  const { t } = useLang();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["45%", "0%"]);

  return (
    <footer ref={ref} className="relative border-t border-line">
      {/* z-10: the rising wordmark below is transformed, so it would otherwise paint over these links */}
      <div className="relative z-10 mx-auto flex max-w-[1600px] flex-col gap-6 px-5 pb-6 pt-12 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-10">
        <p>
          © {new Date().getFullYear()} {t.footer.rights}
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <EmailLink className="link-draw" align="right" direction="up">
            E-mail
          </EmailLink>
          <a className="link-draw" href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="link-draw" href={profile.cv} download>
            {t.nav.cv}
          </a>
          <button type="button" className="link-draw" onClick={() => scrollToTarget(0)}>
            {t.footer.top}
          </button>
        </div>
      </div>
      {/* Only the wordmark is clipped, so the e-mail menu can open above the footer */}
      <div className="overflow-hidden">
        <motion.p
          aria-hidden
          style={{ y }}
          className="display pointer-events-none select-none whitespace-nowrap px-3 pb-[2vw] text-center text-[13.6vw] leading-[0.9] text-ink/90"
        >
          Richard Owen
        </motion.p>
      </div>
    </footer>
  );
}
