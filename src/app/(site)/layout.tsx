import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { Cursor } from "@/components/motion/cursor";
import { Intro } from "@/components/motion/intro";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <Intro>
      <SmoothScroll />
      <Cursor />
      <Nav />
      <div aria-hidden className="margin-rules">
        <div />
      </div>
      {/* Above the margin rules; cards and other filled surfaces cover them */}
      <div className="relative z-[1]">
        {/* Batik cloth behind the content; scrolls with the page */}
        <div aria-hidden className="batik-bg" />
        <main id="main">{children}</main>
        <Footer />
      </div>
    </Intro>
  );
}
