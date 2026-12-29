import Link from "next/link";
import { container, navItems } from "@/app/site";
import { Button } from "./Button";
import { Nav } from "./Nav";

/** Site header shared by all pages: name, navigation and the CV button. */
export function SiteHeader() {
  return (
    <header id="top" className={`${container} flex flex-wrap items-center gap-x-4 gap-y-4 py-6 md:gap-x-6`}>
      <Link
        href="/"
        className="order-1 mr-auto rounded-control text-lead outline-accent focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Alina Bolharova
      </Link>
      <div className="order-3 w-full lg:order-2 lg:w-auto">
        <Nav items={navItems} />
      </div>
      <div className="order-2 lg:order-3">
        <Button size="sm" href="/cv.pdf" download>
          <span className="sr-only md:not-sr-only">Download </span>CV ↓
        </Button>
      </div>
    </header>
  );
}
