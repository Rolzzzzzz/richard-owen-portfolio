"use client";

import { useLang } from "@/components/providers";
import { FadeIn } from "@/components/motion/primitives";
import { SectionHeading } from "./section-heading";

type Group = { id: string; name: string; items: string[] };

export function Skills({ groups }: { groups: Group[] }) {
  const { t } = useLang();
  return (
    <section id="skills" className="mx-auto max-w-[1600px] scroll-mt-24 px-5 py-24 md:px-10 md:py-32">
      <SectionHeading>{t.skills.title}</SectionHeading>

      <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map((g, i) => (
          <FadeIn key={g.id} delay={i * 0.08}>
            <h3 className="mb-4 border-b border-line pb-3 text-sm text-muted">{g.name}</h3>
            <ul className="space-y-1.5">
              {g.items.map((s) => (
                <li key={s} className="font-display text-2xl leading-snug">
                  {s}
                </li>
              ))}
            </ul>
          </FadeIn>
        ))}
      </div>

      <div className="mt-28">
        <h3 className="mb-10 font-display text-4xl italic md:text-5xl">{t.skills.howTitle}</h3>
        <div className="grid gap-10 md:grid-cols-3">
          {t.skills.how.map((h, i) => (
            <FadeIn key={h.t} delay={i * 0.1} className="border-t border-accent pt-5">
              <h4 className="mb-3 text-xl">{h.t}</h4>
              <p className="max-w-[40ch] text-muted">{h.d}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
