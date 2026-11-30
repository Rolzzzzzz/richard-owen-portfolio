"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { useLang } from "@/components/providers";
import { FadeIn } from "@/components/motion/primitives";
import { SectionHeading } from "./section-heading";

type Entry = {
  id: string;
  kind: "work" | "education";
  title: string;
  org: string;
  location: string | null;
  period: string;
  details: string[];
};

/** Timeline whose spine draws itself as you scroll through it. */
export function Journey({ entries }: { entries: Entry[] }) {
  const { t } = useLang();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="journey" className="mx-auto max-w-[1600px] scroll-mt-24 px-5 py-24 md:px-10 md:py-32">
      <SectionHeading>{t.journey.title}</SectionHeading>

      <ol ref={ref} className="relative ml-2 md:ml-[calc(25%+0.5rem)]">
        <div aria-hidden className="absolute left-0 top-0 h-full w-px bg-line" />
        <motion.div aria-hidden style={{ scaleY }} className="absolute left-0 top-0 h-full w-px origin-top bg-accent" />

        {entries.map((e) => (
          <li key={e.id} className="relative pb-16 pl-8 last:pb-0 md:pl-14">
            <span aria-hidden className="absolute -left-[5px] top-2 size-[11px] rounded-full border border-accent bg-bg" />
            <FadeIn>
              <p className="mb-2 text-sm text-accent">{e.kind === "work" ? t.journey.work : t.journey.education}</p>
              <h3 className="font-display text-[clamp(1.8rem,3.4vw,3rem)] leading-tight">{e.title}</h3>
              <p className="mt-2 text-muted">
                {e.org}
                {e.location ? `, ${e.location}` : ""} <span className="mx-2 text-line">/</span> <span className="tabular-nums">{e.period}</span>
              </p>
              <ul className="mt-5 max-w-[62ch] space-y-2">
                {e.details.map((d, i) => (
                  <li key={i} className="relative pl-5 text-muted before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-muted">
                    {d}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </li>
        ))}
      </ol>
    </section>
  );
}
