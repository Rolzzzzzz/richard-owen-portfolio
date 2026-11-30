"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useLang } from "@/components/providers";
import { EASE, FadeIn, Magnetic, RevealImage, RevealLines, SplitLetters } from "@/components/motion/primitives";
import type { ProjectView } from "@/lib/content";

export function ProjectDetail({ project: p, next }: { project: ProjectView; next: ProjectView | null }) {
  const { t } = useLang();
  const desktop = p.gallery.filter((g) => g.kind !== "mobile");
  const mobile = p.gallery.filter((g) => g.kind === "mobile");

  return (
    <article className="mx-auto max-w-[1600px] px-5 pt-32 md:px-10 md:pt-40">
      <Link href="/#work" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink">
        <ArrowLeft aria-hidden className="size-4" strokeWidth={1.5} />
        <span className="link-draw">{t.work.back}</span>
      </Link>

      <header className="mt-10 grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <motion.p
            className="mb-4 text-muted"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
          >
            {p.category}, <span className="tabular-nums">{p.year}</span>
          </motion.p>
          <h1 className="display text-[clamp(3.4rem,10vw,10rem)]">
            <SplitLetters text={p.title} delay={0.35} stagger={0.03} />
          </h1>
        </div>
        <motion.div
          className="md:col-span-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
        >
          <p className="text-sm text-muted">{p.context}</p>
          {p.liveUrl && (
            <Magnetic className="mt-5">
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-medium text-bg transition-colors hover:bg-accent hover:text-accent-ink"
              >
                {t.work.live}
                <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.5} />
              </a>
            </Magnetic>
          )}
        </motion.div>
      </header>

      {/* Images keep their real proportions (width/height only reserve space until the file loads). */}
      <RevealImage className="mt-14 w-full rounded-2xl border border-line md:mt-20">
        <Image
          src={p.cover}
          alt={`${p.title} cover`}
          width={2000}
          height={1025}
          priority
          sizes="(min-width: 1600px) 1520px, 100vw"
          className="block h-auto w-full"
        />
      </RevealImage>

      <FadeIn className="mx-auto mt-20 max-w-[60ch] md:mt-28">
        <p className="font-display text-[clamp(1.5rem,2.6vw,2.2rem)] leading-snug">{p.summary}</p>
      </FadeIn>

      <section className="mt-20 grid gap-12 border-t border-line pt-10 md:mt-28 md:grid-cols-3">
        {[
          { h: t.work.role, b: p.role },
          { h: t.work.impact, b: p.impact },
          { h: t.work.learned, b: p.learned },
        ].map((x, i) => (
          <FadeIn key={x.h} delay={i * 0.1}>
            <h2 className="mb-4 text-sm text-accent">{x.h}</h2>
            <p className="text-muted">{x.b}</p>
          </FadeIn>
        ))}
      </section>

      <FadeIn className="mt-16 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span className="mr-4 text-sm text-muted">{t.work.stack}</span>
        {p.stack.map((s) => (
          <span key={s} className="text-[15px]">
            {s}
          </span>
        ))}
      </FadeIn>

      {p.gallery.length > 0 && (
        <section className="mt-28 md:mt-40">
          <RevealLines>
            <h2 className="display mb-14 text-[clamp(2.6rem,6vw,5.5rem)]">{t.work.gallery}</h2>
          </RevealLines>

          <div className="space-y-20 md:space-y-28">
            {desktop.map((g, i) => (
              <figure key={g.src + i} className={i % 2 ? "md:ml-[16%]" : "md:mr-[16%]"}>
                <RevealImage className="w-full rounded-2xl border border-line">
                  <Image
                    src={g.src}
                    alt={g.caption || p.title}
                    width={1440}
                    height={900}
                    sizes="(min-width: 768px) 84vw, 100vw"
                    className="block h-auto w-full"
                  />
                </RevealImage>
                {g.caption && <figcaption className="mt-4 max-w-[60ch] text-sm text-muted">{g.caption}</figcaption>}
              </figure>
            ))}
          </div>

          {mobile.length > 0 && (
            <div className="mt-24 flex flex-wrap justify-center gap-8 md:gap-14">
              {mobile.map((g, i) => (
                <FadeIn key={g.src} delay={i * 0.12}>
                  <figure className="w-[min(70vw,300px)]">
                    <div className="relative aspect-[390/844] overflow-hidden rounded-[28px] border-[6px] border-ink/90 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.35)]">
                      <Image src={g.src} alt={g.caption || p.title} fill sizes="300px" className="object-cover object-top" />
                    </div>
                    {g.caption && <figcaption className="mt-4 text-center text-sm text-muted">{g.caption}</figcaption>}
                  </figure>
                </FadeIn>
              ))}
            </div>
          )}
        </section>
      )}

      {next && (
        <Link
          href={`/work/${next.slug}`}
          data-cursor={t.work.cursor}
          className="group mt-32 block border-t border-line py-16 md:mt-44 md:py-24"
        >
          <p className="mb-4 text-sm text-muted">{t.work.next}</p>
          <p className="display text-[clamp(3rem,10vw,10rem)] transition-[color,translate] duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-4 group-hover:text-accent">
            {next.title}
          </p>
        </Link>
      )}
    </article>
  );
}
