"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { animate, motion, useAnimationFrame, useMotionValue, useScroll, useTransform } from "motion/react";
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

  // Portrait wipe: 1 = hidden, 0 = fully shown. Kept as a value so the name overlay can follow it.
  const hidden = useMotionValue(1);
  const portraitClip = useTransform(hidden, (v) => `inset(${v * 100}% 0 0 0)`);
  useEffect(() => {
    if (!play) return;
    const controls = animate(hidden, 0, { duration: 1.5, ease: [0.76, 0, 0.24, 1], delay: 0.35 });
    return () => controls.stop();
  }, [play, hidden]);

  // Where the name crosses the photo, a dark copy of the name is shown instead,
  // so every letter stays readable on top of the light portrait (both themes).
  const portraitRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const lastClip = useRef("");
  useAnimationFrame(() => {
    const photo = portraitRef.current;
    const overlay = overlayRef.current;
    if (!photo || !overlay || scrollYProgress.get() >= 1) return;
    const p = photo.getBoundingClientRect();
    const o = overlay.getBoundingClientRect();
    const visibleTop = p.top + p.height * hidden.get();
    const clip = `inset(${Math.round(visibleTop - o.top)}px ${Math.round(o.right - p.right)}px ${Math.round(o.bottom - p.bottom)}px ${Math.round(p.left - o.left)}px)`;
    if (clip !== lastClip.current) {
      overlay.style.clipPath = clip;
      lastClip.current = clip;
    }
  });

  const appear = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: play ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <section ref={ref} className="relative mx-auto min-h-[100svh] max-w-[1600px] overflow-hidden px-5 pb-10 pt-28 md:px-10 md:pt-32">
      {/* Portrait: wipes up from the bottom, then drifts with scroll.
          Phones: in the flow above the name (no overlap). Desktop: floats top-right behind the name. */}
      <motion.div
        ref={portraitRef}
        className="relative ml-auto w-[62vw] max-w-[440px] md:absolute md:right-10 md:top-24 md:ml-0 md:w-[30vw]"
        style={{ y: imgY, clipPath: portraitClip }}
      >
        <motion.div style={{ scale: imgScale }} className="relative aspect-[3/4] w-full">
          <Image
            src={profile.portrait}
            alt="Portrait of Richard Owen Lesmana"
            fill
            priority
            sizes="(min-width: 768px) 30vw, 62vw"
            className="object-cover grayscale contrast-[1.05]"
          />
        </motion.div>
      </motion.div>

      <div className="relative mt-8 flex flex-col justify-end md:mt-0 md:min-h-[calc(100svh-10rem)]">
        <motion.div style={{ y: nameY }}>
          <motion.p {...appear(0.2)} className="mb-4 font-display text-2xl italic text-muted md:text-3xl">
            {t.hero.greeting}
          </motion.p>
        </motion.div>

        <motion.div style={{ y: nameY }} className="relative">
          <h1 className="display text-[clamp(3.6rem,12.5vw,13rem)]">
            <HeroName play={play} />
          </h1>
          {/* Dark copy, clipped to the photo (see useAnimationFrame above) */}
          <div
            ref={overlayRef}
            aria-hidden
            className="display pointer-events-none absolute inset-0 text-[clamp(3.6rem,12.5vw,13rem)] text-[#0f1b18]"
            style={{ clipPath: "inset(100%)" }}
          >
            <HeroName play={play} />
          </div>
        </motion.div>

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

function HeroName({ play }: { play: boolean }) {
  return (
    <>
      <span className="block">
        <SplitLetters text="Richard" play={play} delay={0.1} />
      </span>
      <span className="block pl-[6vw]">
        <SplitLetters text="Owen Lesmana" play={play} delay={0.35} stagger={0.03} />
      </span>
    </>
  );
}
