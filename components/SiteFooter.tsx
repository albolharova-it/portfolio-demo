import Link from "next/link";
import { container, contactLinks, email } from "@/app/site";

const link =
  "inline-block rounded-control py-2 underline-offset-4 hover:underline " +
  "outline-canvas focus-visible:outline-2 focus-visible:outline-offset-2";

/** Site footer shared by all pages: copyright, channels and a way back to the top. */
export function SiteFooter() {
  return (
    <footer id="footer" className="border-t border-ink-muted bg-accent text-canvas">
      <div
        className={`${container} flex flex-col gap-2 py-6 text-caption md:flex-row md:flex-wrap md:items-center md:justify-between`}
      >
        <p>© 2026 Alina Bolharova</p>
        <ul className="flex flex-wrap gap-x-6 uppercase">
          <li>
            <Link href="/about" className={link}>
              About
            </Link>
          </li>
          <li>
            <Link href="/contact" className={link}>
              Contact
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
              Back to top ↑
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
