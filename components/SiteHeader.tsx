"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { localePath, splitLocale, type Locale } from "@/app/i18n";
import type { Dictionary } from "@/app/i18n/en";
import { container, navPaths } from "@/app/site";
import { Button } from "./Button";
import { MenuButton, Nav } from "./Nav";

/**
 * Site header shared by all pages: name, navigation, language switch and the CV button.
 * The current page comes from the address. Below `lg` the navigation and CV button sit behind a menu button;
 * the language button stays next to the name on every width.
 */
export function SiteHeader({ lang, text }: { lang: Locale; text: Dictionary["common"] }) {
  const pathname = usePathname();
  const [, page] = splitLocale(pathname);
  const otherLang: Locale = lang === "en" ? "uk" : "en";
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonWrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonWrap.current?.querySelector("button")?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);
  const items = [
    { label: text.nav.home, href: localePath(lang, navPaths.home) },
    { label: text.nav.about, href: localePath(lang, navPaths.about) },
    { label: text.nav.contact, href: localePath(lang, navPaths.contact) },
  ];

  return (
    <header id="top" className={`${container} flex flex-wrap items-center gap-x-3 gap-y-4 py-6 md:gap-x-6`}>
      <div className="order-1 mr-auto flex items-center gap-3 md:gap-4">
        <Link
          href={localePath(lang, "/")}
          onClick={close}
          className="rounded-control text-lead outline-accent focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          {text.name}
        </Link>
        <Link
          href={localePath(otherLang, page)}
          hrefLang={text.switchLang}
          lang={text.switchLang}
          aria-label={text.switchTo}
          onClick={close}
          className={
            "inline-flex items-center justify-center rounded-control border border-ink-muted px-3 py-3 " +
            "text-body uppercase text-accent transition-colors hover:border-accent hover:bg-accent hover:text-canvas " +
            "outline-accent focus-visible:outline-2 focus-visible:outline-offset-2"
          }
        >
          {text.switchShort}
        </Link>
      </div>
      <div ref={buttonWrap} className="order-2 lg:hidden">
        <MenuButton
          open={open}
          controls={panelId}
          onClick={() => setOpen((v) => !v)}
          openLabel={text.menu}
          closeLabel={text.close}
        />
      </div>
      <div
        id={panelId}
        className={`${open ? "flex" : "hidden"} order-3 w-full flex-col items-start gap-4 lg:order-3 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-6`}
      >
        <Nav items={items} current={localePath(lang, page)} label={text.mainNavLabel} stacked onNavigate={close} />
        <Button size="sm" href="/cv.pdf" download>
          {text.cvLong}
        </Button>
      </div>
    </header>
  );
}
