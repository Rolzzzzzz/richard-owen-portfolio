"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useLang } from "@/components/providers";
import type { ProjectView } from "@/lib/content";
import { SectionHeading } from "./section-heading";

/**
 * Projects as full-height cards that stick and stack: as the next card slides
 * over, the previous one shrinks and dims, like prints being laid on a table.
 */
export function Work({ projects }: { projects: ProjectView[] }) {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="work" className="mx-auto max-w-[1600px] scroll-mt-24 px-5 pt-28 md:px-10 md:pt-40">
      <SectionHeading aside={t.work.lead}>{t.work.title}</SectionHeading>

      <div ref={ref} className="relative -mt-10 md:-mt-14">
        {projects.map((p, i) => {
          const start = i / projects.length;
          return <Card key={p.slug} p={p} i={i} progress={scrollYProgress} range={[start, 1]} target={1 - (projects.length - i) * 0.04} />;
        })}
      </div>
    </section>
  );
}

function Card({
  p,
  i,
  progress,
  range,
  target,
}: {
  p: ProjectView;
  i: number;
  progress: MotionValue<number>;
  range: [number, number];
  target: number;
}) {
  const { t } = useLang();
  const scale = useTransform(progress, range, [1, target]);
  const dim = useTransform(progress, range, [0, 0.35]);

  return (
    // Cards sit just under the nav (not centred in the screen), so the first one follows the heading closely
    <div className="sticky top-0 flex h-[100svh] items-start justify-center pb-6 pt-20 md:pb-10 md:pt-24">
      <motion.article
        style={{ scale, top: `calc(${i * 22}px)` }}
        className="relative w-full origin-top overflow-hidden rounded-2xl border border-line bg-surface"
      >
        <Link
          href={`/work/${p.slug}`}
          data-cursor={t.work.cursor}
          className="group grid md:grid-cols-12 md:items-center"
          aria-label={`${t.work.view}: ${p.title}`}
        >
          <div className="flex flex-col justify-between gap-8 self-stretch p-6 md:col-span-5 md:p-10">
            <div className="flex justify-between text-sm text-muted">
              <span>{p.category}</span>
              <span className="tabular-nums">{p.year}</span>
            </div>
            <div>
              <h3 className="display text-[clamp(2.8rem,6vw,6rem)] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-2">
                {p.title}
              </h3>
              <p className="mt-5 line-clamp-4 max-w-[48ch] text-muted">{p.summary}</p>
            </div>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-muted">
              {p.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          {/* Cover keeps its real proportions (width/height only reserve space until it loads).
              Nested radius: card 16 minus the 12-16px inset, floored at 4. */}
          <div className="relative m-3 overflow-hidden rounded-sm border border-line md:col-span-7 md:m-4">
            <Image
              src={p.cover}
              alt={`${p.title} screenshot`}
              width={2000}
              height={1025}
              sizes="(min-width: 768px) 58vw, 100vw"
              className="block h-auto w-full transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
            />
          </div>
        </Link>
        <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-bg" />
      </motion.article>
    </div>
  );
}
