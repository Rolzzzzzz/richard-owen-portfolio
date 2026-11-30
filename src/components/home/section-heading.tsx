import { RevealLines } from "@/components/motion/primitives";

/** Large section title, set in Bodoni, rising from a mask. */
export function SectionHeading({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="mb-14 flex flex-col gap-6 border-t border-line pt-6 md:mb-20 md:flex-row md:items-end md:justify-between">
      <RevealLines>
        <h2 className="display text-[clamp(3rem,8vw,7.5rem)]">{children}</h2>
      </RevealLines>
      {aside && <div className="max-w-[44ch] text-muted md:pb-3">{aside}</div>}
    </div>
  );
}
