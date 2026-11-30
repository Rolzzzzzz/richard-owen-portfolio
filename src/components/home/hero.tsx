"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useLang } from "@/components/providers";
import { useIntroDone } from "@/components/motion/intro";
import { EASE, Magnetic, SplitLetters } from "@/components/motion/primitives";
import { scrollToTarget } from "@/components/motion/smooth-scroll";
import { profile } from "@/lib/profile";

export function Hero() {
  const { t } = useLang();
  const play = useIntroDone();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const appear = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: play ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <section ref={ref} className="relative mx-auto min-h-[100svh] max-w-[1600px] overflow-hidden px-5 pb-10 pt-28 md:px-10 md:pt-32">
      {/* Portrait: wipes up from the bottom, then drifts with scroll */}
      <motion.div
        className="absolute right-5 top-28 w-[46vw] max-w-[440px] md:right-10 md:top-24 md:w-[30vw]"
        style={{ y: imgY }}
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        animate={play ? { clipPath: "inset(0% 0 0 0)" } : undefined}
        transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1], delay: 0.35 }}
      >
        <motion.div style={{ scale: imgScale }} className="relative aspect-[3/4] w-full">
          <Image
            src={profile.portrait}
            alt="Portrait of Richard Owen Lesmana"
            fill
            priority
            sizes="(min-width: 768px) 30vw, 46vw"
            className="object-cover grayscale contrast-[1.05]"
          />
        </motion.div>
      </motion.div>

      {/* No z-index here on purpose: the name must share a stacking context with the
          portrait so its difference blend (dark mode) inverts the letters over the photo. */}
      <div className="relative flex min-h-[calc(100svh-10rem)] flex-col justify-end">
        <motion.div style={{ y: nameY }}>
          <motion.p {...appear(0.2)} className="mb-4 font-display text-2xl italic text-muted md:text-3xl">
            {t.hero.greeting}
          </motion.p>
        </motion.div>

        <motion.h1 style={{ y: nameY }} className="display text-[clamp(3.6rem,12.5vw,13rem)] dark:text-[#fbfff7] dark:mix-blend-difference">
          <span className="block">
            <SplitLetters text="Richard" play={play} delay={0.1} />
          </span>
          <span className="block pl-[6vw]">
            <SplitLetters text="Owen Lesmana" play={play} delay={0.35} stagger={0.03} />
          </span>
        </motion.h1>

        <motion.div style={{ opacity: fade }} className="relative z-10 mt-10 grid gap-8 md:grid-cols-12 md:items-end">
          <motion.div {...appear(0.9)} className="md:col-span-5 md:col-start-1">
            <p className="text-lg text-ink md:text-xl">{t.hero.role}</p>
            <p className="mt-3 max-w-[46ch] text-muted">{t.hero.intro}</p>
          </motion.div>

          <motion.div {...appear(1.05)} className="flex flex-wrap items-center gap-3 md:col-span-4 md:col-start-6">
            <Magnetic>
              <a
                href={profile.cv}
                download
                className="inline-flex h-12 items-center rounded-full bg-ink px-6 text-[15px] font-medium text-bg transition-colors hover:bg-accent hover:text-accent-ink"
              >
                {t.nav.cv}
              </a>
            </Magnetic>
            <Magnetic>
              <button
                type="button"
                onClick={() => scrollToTarget("#contact")}
                className="inline-flex h-12 items-center rounded-full border border-line px-6 text-[15px] transition-colors hover:border-accent"
              >
                {t.nav.contact}
              </button>
            </Magnetic>
          </motion.div>

          <motion.div {...appear(1.2)} className="text-sm text-muted md:col-span-3 md:text-right">
            <p>{t.hero.based}</p>
            <p className="mt-1 inline-flex items-center gap-2 text-ink">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {t.hero.available}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
