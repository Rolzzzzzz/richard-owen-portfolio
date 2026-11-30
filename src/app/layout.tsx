import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";
import { Providers } from "@/components/providers";
import { getLang } from "@/lib/lang-server";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
  style: ["normal", "italic"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

// Public URL used for social-share previews. On Vercel the production domain is
// picked up automatically unless NEXT_PUBLIC_SITE_URL is set to a real domain.
const envUrl = process.env.NEXT_PUBLIC_SITE_URL;
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl =
  envUrl && !envUrl.includes("localhost") ? envUrl : vercelUrl ? `https://${vercelUrl}` : envUrl ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Richard Owen Lesmana — Front-end Developer & Designer",
    template: "%s — Richard Owen Lesmana",
  },
  description:
    "Portfolio of Richard Owen Lesmana, Computer Science student at BINUS University working where visual design and front-end development meet.",
  openGraph: {
    title: "Richard Owen Lesmana — Front-end Developer & Designer",
    description: "Selected work: ShipDecKK, Judol Comment Detector, Kerjain.",
    images: ["/images/projects/kerjain/cover.jpg"],
    type: "website",
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0f1b18" },
    { media: "(prefers-color-scheme: light)", color: "#eef0ec" },
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  return (
    <html lang={lang} suppressHydrationWarning className={`${bodoni.variable} ${hanken.variable}`}>
      <head>
        {/* Decide before first paint whether the intro curtain plays (first visit of the session only). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('intro-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.dataset.intro='skip'}catch(e){}",
          }}
        />
      </head>
      <body className="grain bg-bg text-ink">
        <Providers lang={lang}>{children}</Providers>
      </body>
    </html>
  );
}
