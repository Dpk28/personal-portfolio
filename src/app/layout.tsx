import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { Header } from "@/components/Header";
import { PointerFX } from "@/components/PointerFX";
import { Icon } from "@/components/Icon";
import { site } from "@/content/site";
import "./globals.css";
import "./portfolio.css";

const body = Geist({ variable: "--ff-body", subsets: ["latin"], display: "swap" });
const mono = Geist_Mono({ variable: "--ff-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.links.linkedin }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: "/",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport: Viewport = { themeColor: "#0a0a0a", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${mono.variable} antialiased`}>
      <head>
        {/* Scroll reveals need JS; without it, show everything. */}
        <noscript>
          <style>{`
            .reveal { opacity: 1 !important; transform: none !important; }
            .mobile-toggle, .gallery-trigger, .copy-email { display: none !important; }
          `}</style>
        </noscript>
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-night"
        >
          Skip to content
        </a>
        <PointerFX />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <footer className="shell footer">
          <p>© {site.name}</p>
          <Link href="/#home">Back to top <Icon name="arrow" className="-rotate-90" size={16} /></Link>
        </footer>
      </body>
    </html>
  );
}
