import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { LaptopScreen } from "@/components/LaptopScreen";
import { WorkCard } from "@/components/WorkCard";
import { cases, getCase } from "@/content/cases";
import { getDictionary, hasLocale, localePath, locales } from "../../../i18n";
import { buildMetadata } from "../../../seo";
import { container, navPaths } from "../../../site";

/** Pictures go after these paragraphs (0 = after the first). With fewer paragraphs the rest are placed at the end. */
const imageAfter = [0, 2, 3];

export function generateStaticParams() {
  return locales.flatMap((lang) => cases.map((c) => ({ lang, slug: c.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/cases/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const item = getCase(slug);
  if (!hasLocale(lang) || !item) return {};
  const text = item.text[lang];
  return buildMetadata({
    lang,
    path: `/cases/${slug}`,
    title: text.title,
    description: text.summary,
    image: { file: item.share, alt: text.shareAlt },
  });
}

export default async function CasePage({ params }: PageProps<"/[lang]/cases/[slug]">) {
  const { lang, slug } = await params;
  const item = getCase(slug);
  if (!hasLocale(lang) || !item) notFound();
  const t = getDictionary(lang);
  const text = item.text[lang];
  const labels = t.casePage;
  const next = cases[(cases.indexOf(item) + 1) % cases.length];
  const nextText = next.text[lang];

  return (
    <div className={`${container} flex flex-col gap-8 pb-8`}>
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <section id="case-intro" aria-labelledby="case-title" className="flex max-w-text flex-col items-start gap-6">
          <Link
            href={`${localePath(lang, navPaths.home)}#work`}
            className="inline-block rounded-control py-2 text-caption uppercase underline-offset-4 outline-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {labels.back}
          </Link>
          <div className="flex flex-col gap-3">
            <p className="text-caption uppercase text-ink-muted">{text.type}</p>
            <h1 id="case-title" className="text-heading md:text-display">
              {text.title}
            </h1>
          </div>
          <p className="text-lead">{text.summary}</p>
          <dl className="grid w-full gap-3 border-t border-line pt-4 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <dt className="text-caption uppercase text-ink-muted">{labels.roleLabel}</dt>
              <dd>{text.role}</dd>
            </div>
            <div className="flex flex-col gap-2">
              <dt className="text-caption uppercase text-ink-muted">{labels.yearLabel}</dt>
              <dd>{item.year}</dd>
            </div>
          </dl>
          <div className="flex flex-col gap-3">
            <h2 className="sr-only">{labels.tagsLabel}</h2>
            <ul className="flex flex-wrap gap-3">
              {text.tags.map((tag) => (
                <li key={tag} className="rounded-control border border-ink-muted px-3 py-2 text-caption">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="case-cover" aria-label={text.coverAlt}>
          <div className="relative aspect-cover w-full overflow-hidden rounded-card bg-surface">
            <Image
              src={item.cover}
              alt={text.coverAlt}
              fill
              priority
              sizes="(min-width: 1280px) 40rem, (min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </section>
      </div>

      <section id="case-body" aria-label={text.title} className="mx-auto flex w-full max-w-text flex-col gap-6">
        {text.body.map((paragraph, i) => {
          const slot = imageAfter.indexOf(i);
          const isLast = i === text.body.length - 1;
          // Pictures that found no paragraph of their own go after the last one.
          const pictures = slot >= 0 ? [slot] : isLast ? imageAfter.map((_, k) => k).filter((k) => imageAfter[k] > i) : [];
          return (
            <div key={i} className="flex flex-col gap-6">
              <p>{paragraph}</p>
              {pictures.map((k) =>
                item.images[k] && text.images[k] ? (
                  <figure key={k} className="flex flex-col gap-3">
                    {item.scrollImages?.includes(k) ? (
                      <LaptopScreen
                        src={item.images[k]}
                        alt={text.images[k].alt}
                        background={item.scrollBackgrounds?.[k]}
                        scrollHint={labels.scrollHint}
                        zoomLabel={labels.zoom}
                        closeLabel={labels.zoomClose}
                      />
                    ) : (
                      <div className="relative aspect-cover w-full overflow-hidden rounded-card bg-surface">
                        <Image
                          src={item.images[k]}
                          alt={text.images[k].alt}
                          fill
                          sizes="(min-width: 768px) 36rem, 100vw"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <figcaption className="text-caption text-ink-muted">{text.images[k].caption}</figcaption>
                  </figure>
                ) : null,
              )}
            </div>
          );
        })}
      </section>

      <div className="grid items-start gap-8 lg:grid-cols-2">
        <section id="case-next" aria-labelledby="case-next-title" className="flex max-w-text flex-col gap-4">
          <h2 id="case-next-title" className="text-heading">
            {labels.nextTitle}
          </h2>
          <WorkCard
            number={next.number}
            title={nextText.title.split(" — ")[0]}
            type={nextText.type}
            href={localePath(lang, `/cases/${next.slug}`)}
            cover={{ src: next.cover.src, alt: nextText.coverAlt }}
          />
        </section>

        <section
          id="case-contact"
          aria-labelledby="case-contact-title"
          className="flex flex-col items-start gap-6 rounded-card bg-surface p-6"
        >
          <div className="flex max-w-text flex-col gap-3">
            <h2 id="case-contact-title" className="text-heading">
              {labels.ctaTitle}
            </h2>
            <p>{labels.cta}</p>
          </div>
          <Button variant="primary" href={localePath(lang, navPaths.contact)}>
            {labels.ctaButton}
          </Button>
        </section>
      </div>
    </div>
  );
}
