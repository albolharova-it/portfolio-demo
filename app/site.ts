/** Shared section container: page width and side gutters (see CLAUDE.md, «Розкладка»). */
export const container = "mx-auto w-full max-w-page px-6 md:px-8";

export const email = "al.malovanets@gmail.com";

export const contactLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/alina-bolharova-32a329404" },
  { label: "Behance", href: "https://www.behance.net/81f51941" },
  { label: "Telegram", href: "https://t.me/alinabolharova" },
];

/** Pages of the site, in menu order (paths without a language prefix). */
export const navPaths = { home: "/", about: "/about", contact: "/contact" } as const;

/** Public address of the site: base for absolute links in previews (Open Graph). */
export const siteUrl = "https://portfolio-demo-delta-lime.vercel.app";
