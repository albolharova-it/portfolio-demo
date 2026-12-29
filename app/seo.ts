import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import shareImage from "@/assets/share.jpg";
import { getDictionary, localePath, type Locale } from "./i18n";

type Options = {
  lang: Locale;
  /** Page path without a language prefix: "/", "/about", "/cases/lasunka". */
  path: string;
  /** Page title without the site name (the layout adds « — name »). Omit on the home page. */
  title?: string;
  description?: string;
  /** Picture for link previews (1200×630). Default: the picture of the whole site. */
  image?: { file: StaticImageData; alt: string };
};

/** Title, description, language alternates and link-preview tags (Open Graph, Twitter) of one page. */
export function buildMetadata({ lang, path, title, description, image }: Options): Metadata {
  const t = getDictionary(lang);
  const fullTitle = title ? `${title} — ${t.common.name}` : t.meta.title;
  const text = description ?? t.meta.description;
  const picture = image ?? { file: shareImage, alt: t.meta.title };
  const url = localePath(lang, path);

  return {
    ...(title ? { title } : {}),
    description: text,
    alternates: { canonical: url, languages: { en: localePath("en", path), uk: localePath("uk", path) } },
    openGraph: {
      type: "website",
      siteName: t.common.name,
      locale: lang === "uk" ? "uk_UA" : "en_US",
      url,
      title: fullTitle,
      description: text,
      images: [{ url: picture.file.src, width: picture.file.width, height: picture.file.height, alt: picture.alt }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: text, images: [picture.file.src] },
  };
}
