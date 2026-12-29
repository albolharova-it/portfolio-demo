"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { container, navItems } from "@/app/site";
import { Button } from "./Button";
import { MenuButton, Nav } from "./Nav";

/**
 * Site header shared by all pages: name, navigation and the CV button.
 * The current page comes from the address. Below `lg` the navigation and CV button sit behind a menu button.
 */
export function SiteHeader() {
  const pathname = usePathname();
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

  return (
    <header id="top" className={`${container} flex flex-wrap items-center gap-x-4 gap-y-4 py-6 md:gap-x-6`}>
      <Link
        href="/"
        onClick={close}
        className="order-1 mr-auto rounded-control text-lead outline-accent focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Alina Bolharova
      </Link>
      <div ref={buttonWrap} className="order-2 lg:hidden">
        <MenuButton open={open} controls={panelId} onClick={() => setOpen((v) => !v)} />
      </div>
      <div
        id={panelId}
        className={`${open ? "flex" : "hidden"} order-3 w-full flex-col items-start gap-4 lg:order-3 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-6`}
      >
        <Nav items={navItems} current={pathname} stacked onNavigate={close} />
        <Button size="sm" href="/cv.pdf" download>
          Download CV ↓
        </Button>
      </div>
    </header>
  );
}
