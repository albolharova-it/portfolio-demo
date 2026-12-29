import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { mate } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Alina Bolharova — UI/UX Designer", template: "%s — Alina Bolharova" },
  description:
    "UI/UX designer for brands that sell online: a clear catalog, a simple cart, a fast checkout.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${mate.variable} h-full antialiased motion-safe:scroll-smooth`}>
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#content"
          className={
            "sr-only rounded-control bg-accent px-4 py-2 text-canvas outline-accent " +
            "focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus-visible:outline-2 focus-visible:outline-offset-2"
          }
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="content" tabIndex={-1} className="flex flex-1 flex-col outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
