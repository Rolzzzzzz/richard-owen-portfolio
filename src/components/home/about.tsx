"use client";

import Image from "next/image";
import { useLang } from "@/components/providers";
import { FadeIn, RevealImage, ScrollWords } from "@/components/motion/primitives";
import { SectionHeading } from "./section-heading";
import { profile } from "@/lib/profile";

export function About() {
  const { t } = useLang();
  return (
    <section id="about" className="mx-auto max-w-[1600px] scroll-mt-24 px-5 py-24 md:px-10 md:py-32">
      <SectionHeading>{t.about.title}</SectionHeading>

      <ScrollWords text={t.about.statement} className="max-w-[26ch] font-display text-[clamp(1.9rem,4.2vw,4rem)] leading-[1.08] tracking-[-0.02em]" />

      <div className="mt-20 grid gap-12 md:grid-cols-12">
        {/* The photo stays in view while the text beside it scrolls, so the column never runs empty */}
        <figure className="w-full max-w-[360px] self-start md:sticky md:top-28 md:col-span-4">
          <RevealImage className="w-full">
            <Image src={profile.avatar} alt="Richard Owen Lesmana" width={900} height={900} sizes="360px" className="block h-auto w-full" />
          </RevealImage>
          <figcaption className="mt-4 border-t border-line pt-3">
            <span className="block font-display text-lg italic">{profile.name}</span>
            <span className="mt-0.5 block text-sm text-muted">{t.hero.based}</span>
          </figcaption>
        </figure>

        <div className="md:col-span-6 md:col-start-6">
          {t.about.body.map((p, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <p className="mb-6 max-w-[60ch] text-lg leading-relaxed text-muted">{p}</p>
            </FadeIn>
          ))}

          <dl className="mt-10 divide-y divide-line border-y border-line">
            {t.about.facts.map((f, i) => (
              <FadeIn key={f.k} delay={0.1 + i * 0.08} y={12}>
                <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-sm text-muted">{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              </FadeIn>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
