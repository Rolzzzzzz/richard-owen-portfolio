"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLang } from "@/components/providers";
import { FadeIn, Magnetic, RevealLines } from "@/components/motion/primitives";
import { profile } from "@/lib/profile";
import { EmailLink } from "@/components/site/email-link";

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const { t, lang } = useLang();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setErrors({});
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), lang }),
    }).catch(() => null);

    if (res?.ok) {
      setStatus("sent");
      form.reset();
      return;
    }
    const data = await res?.json().catch(() => null);
    setErrors(data?.fieldErrors ?? {});
    setStatus("error");
  }

  return (
    <section id="contact" className="mx-auto max-w-[1600px] scroll-mt-24 px-5 py-24 md:px-10 md:py-32">
      <div className="border-t border-line pt-6">
        <RevealLines>
          <h2 className="display max-w-[14ch] text-[clamp(3rem,8vw,7.5rem)]">{t.contact.title}</h2>
        </RevealLines>
      </div>

      <div className="mt-16 grid gap-16 md:grid-cols-12">
        <FadeIn className="md:col-span-7">
          <p className="mb-10 max-w-[50ch] text-lg text-muted">{t.contact.lead}</p>

          <form onSubmit={onSubmit} noValidate className="grid gap-8 sm:grid-cols-2">
            {/* Honeypot: hidden from people, bots fill it in */}
            <input type="text" name="website" suppressHydrationWarning tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <Field name="name" label={t.contact.name} error={errors.name} autoComplete="name" required />
            <Field name="email" type="email" label={t.contact.email} error={errors.email} autoComplete="email" required />
            <Field name="company" label={t.contact.company} error={errors.company} autoComplete="organization" className="sm:col-span-2" />
            <Field name="body" label={t.contact.message} error={errors.body} textarea required className="sm:col-span-2" />

            <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
              <Magnetic>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex h-14 items-center rounded-full bg-accent px-8 text-[15px] font-medium text-accent-ink transition-opacity disabled:opacity-60"
                >
                  {status === "sending" ? t.contact.sending : t.contact.send}
                </button>
              </Magnetic>
              <AnimatePresence mode="wait">
                {(status === "sent" || status === "error") && (
                  <motion.p
                    key={status}
                    role="status"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={status === "sent" ? "text-ink" : "text-danger"}
                  >
                    {status === "sent" ? t.contact.sent : t.contact.error}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </FadeIn>

        <FadeIn delay={0.15} className="md:col-span-4 md:col-start-9">
          <p className="mb-6 text-sm text-muted">{t.contact.direct}</p>
          <ul className="space-y-5 font-display text-[clamp(1.3rem,2vw,1.75rem)]">
            <li>
              <EmailLink className="link-draw break-all">{profile.email}</EmailLink>
            </li>
            <li>
              <a href={profile.phoneHref} className="link-draw">
                {profile.phone}
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer" className="link-draw">
                {profile.githubLabel}
              </a>
            </li>
            <li>
              <a href={profile.cv} download className="link-draw text-accent">
                {t.nav.cv}
              </a>
            </li>
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  error,
  textarea,
  className,
  ...rest
}: {
  name: string;
  label: string;
  error?: string;
  textarea?: boolean;
  className?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const base =
    "peer w-full border-0 border-b bg-transparent px-0 pb-3 pt-6 text-lg outline-none transition-colors placeholder:text-transparent focus:border-accent " +
    (error ? "border-danger" : "border-line");
  return (
    <label className={"relative block " + (className ?? "")}>
      {textarea ? (
        <textarea suppressHydrationWarning name={name} rows={4} placeholder={label} required={rest.required} className={base + " resize-none"} aria-invalid={!!error} />
      ) : (
        <input suppressHydrationWarning name={name} placeholder={label} className={base} aria-invalid={!!error} {...rest} />
      )}
      {/* Floating label moves with translate/scale (not top/font-size), so it runs on the compositor. 1.2857 = 18px / 14px */}
      <span className="pointer-events-none absolute left-0 top-0 origin-top-left text-sm text-muted transition-[translate,scale,color] duration-300 ease-[var(--ease-out-expo)] peer-placeholder-shown:translate-y-6 peer-placeholder-shown:scale-[1.2857] peer-focus:translate-y-0 peer-focus:scale-100 peer-focus:text-accent">
        {label}
      </span>
      {error && <span className="mt-2 block text-sm text-danger">{error}</span>}
    </label>
  );
}
