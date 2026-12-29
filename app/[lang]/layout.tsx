import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { mate } from "../fonts";
import { getDictionary, hasLocale, locales } from "../i18n";
import { siteUrl } from "../site";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: meta.title, template: `%s — ${getDictionary(lang).common.name}` },
    description: meta.description,
  };
}

/** Root layout of every page and language: header and footer live only here (see CLAUDE.md). */
export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <html lang={lang} className={`${mate.variable} h-full antialiased motion-safe:scroll-smooth`}>
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#content"
          className={
            "sr-only rounded-control bg-accent px-4 py-2 text-canvas outline-accent " +
            "focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus-visible:outline-2 focus-visible:outline-offset-2"
          }
        >
          {t.common.skip}
        </a>
        <SiteHeader lang={lang} text={t.common} />
        <main id="content" tabIndex={-1} className="flex flex-1 flex-col outline-none">
          {children}
        </main>
        <SiteFooter lang={lang} text={t.footer} nav={t.common.nav} />
      </body>
    </html>
  );
}
