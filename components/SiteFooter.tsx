import Link from "next/link";
import { localePath, type Locale } from "@/app/i18n";
import type { Dictionary } from "@/app/i18n/en";
import { container, contactLinks, email, navPaths } from "@/app/site";

const link =
  "inline-block rounded-control py-2 underline-offset-4 hover:underline " +
  "outline-canvas focus-visible:outline-2 focus-visible:outline-offset-2";

/** Site footer shared by all pages: copyright, pages, channels and a way back to the top. */
export function SiteFooter({
  lang,
  text,
  nav,
}: {
  lang: Locale;
  text: Dictionary["footer"];
  nav: Dictionary["common"]["nav"];
}) {
  return (
    <footer id="footer" className="border-t border-ink-muted bg-accent text-canvas">
      <div
        className={`${container} flex flex-col gap-2 py-6 text-caption md:flex-row md:flex-wrap md:items-center md:justify-between`}
      >
        <p>{text.copyright}</p>
        <ul className="flex flex-wrap gap-x-6 uppercase">
          <li>
            <Link href={localePath(lang, navPaths.about)} className={link}>
              {nav.about}
            </Link>
          </li>
          <li>
            <Link href={localePath(lang, navPaths.contact)} className={link}>
              {nav.contact}
            </Link>
          </li>
          <li>
            <a href={`mailto:${email}`} className={`${link} normal-case`}>
              {email}
            </a>
          </li>
          {contactLinks.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className={link}>
                {l.label} ↗
              </a>
            </li>
          ))}
          <li>
            <a href="#top" className={link}>
              {text.top}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
