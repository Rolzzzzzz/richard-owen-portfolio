"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useLang } from "@/components/providers";
import { profile } from "@/lib/profile";
import { EASE } from "@/components/motion/primitives";

/**
 * E-mail link that works everywhere.
 * - Phones/tablets (touch): a plain mailto link, which opens the mail app.
 * - Desktop: mailto often hangs on "choose an app", so a click opens a small menu
 *   instead: compose in Gmail or Outlook on the web, use the mail app, or copy the address.
 * The href stays mailto, so it still works without JavaScript.
 */
export function EmailLink({
  children,
  className,
  align = "left",
  direction = "down",
}: {
  children: React.ReactNode;
  className?: string;
  align?: "left" | "right";
  /** "up" where there is no room below, e.g. the footer at the end of the page */
  direction?: "up" | "down";
}) {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const wrap = useRef<HTMLSpanElement>(null);
  const menuId = useId();

  const to = profile.email;
  const subject = t.mail.subject;
  const links = [
    { label: t.mail.gmail, href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}`, external: true },
    { label: t.mail.outlook, href: `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(to)}&subject=${encodeURIComponent(subject)}`, external: true },
    { label: t.mail.app, href: `mailto:${to}?subject=${encodeURIComponent(subject)}`, external: false },
  ];

  // Close on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(to);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setOpen(false);
      }, 1200);
    } catch {
      setOpen(false);
    }
  }

  return (
    <span ref={wrap} className="relative inline-block">
      <a
        href={`mailto:${to}`}
        className={className}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={(e) => {
          // Desktop pointer → show the chooser; touch devices keep the native mailto.
          if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
            e.preventDefault();
            setOpen((o) => !o);
          }
        }}
      >
        {children}
      </a>

      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            role="menu"
            aria-label={t.mail.label}
            initial={{ opacity: 0, y: direction === "up" ? 6 : -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: direction === "up" ? 4 : -4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: EASE }}
            className={clsx(
              "absolute z-30 w-60 overflow-hidden rounded-xl border border-line bg-surface p-1.5 font-sans text-[15px] leading-normal shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)]",
              direction === "up" ? "bottom-full mb-3" : "top-full mt-3",
              align === "right" ? "right-0" : "left-0",
              direction === "up" ? (align === "right" ? "origin-bottom-right" : "origin-bottom-left") : align === "right" ? "origin-top-right" : "origin-top-left",
            )}
          >
            <p className="truncate px-3 pb-2 pt-1.5 text-xs text-muted">{to}</p>
            {links.map((l) => (
              <a
                key={l.label}
                role="menuitem"
                href={l.href}
                target={l.external ? "_blank" : undefined}
                rel={l.external ? "noreferrer" : undefined}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-md px-3 py-2 text-ink transition-colors hover:bg-bg hover:text-accent focus-visible:bg-bg"
              >
                {l.label}
                {l.external && <ArrowUpRight aria-hidden className="size-4 text-muted" strokeWidth={1.5} />}
              </a>
            ))}
            <button
              type="button"
              role="menuitem"
              onClick={copy}
              className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-ink transition-colors hover:bg-bg hover:text-accent focus-visible:bg-bg"
            >
              {copied ? t.mail.copied : t.mail.copy}
              {copied ? (
                <Check aria-hidden className="size-4 text-accent" strokeWidth={1.5} />
              ) : (
                <Copy aria-hidden className="size-4 text-muted" strokeWidth={1.5} />
              )}
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? (lang === "id" ? "Alamat e-mail tersalin" : "E-mail address copied") : ""}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}
