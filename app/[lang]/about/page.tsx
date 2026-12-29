import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import photo from "@/assets/photo.jpg";
import { Button } from "@/components/Button";
import { getDictionary, hasLocale, localePath } from "../../i18n";
import { container, navPaths } from "../../site";

type TimelineEntry = { period: string; title: string; text: string };

function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="flex flex-col">
      {entries.map((e) => (
        <li key={e.title} className="flex gap-4">
          <span aria-hidden="true" className="flex flex-col items-center">
            <span className="mt-2 size-2 rounded-full bg-accent" />
            <span className="w-px flex-1 bg-line" />
          </span>
          <div className="flex flex-col gap-2 pb-6">
            <span className="text-caption text-ink-muted">{e.period}</span>
            <span className="uppercase text-accent">{e.title}</span>
            <p>{e.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  return {
    title: meta.aboutTitle,
    description: meta.aboutDescription,
    alternates: { canonical: localePath(lang, "/about"), languages: { en: "/about", uk: "/uk/about" } },
  };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { common, about: t } = getDictionary(lang);

  return (
    <div className={`${container} flex flex-col gap-8 pb-8`}>
      <div className="grid items-start gap-8 lg:grid-cols-2">
        <section
          id="about-intro"
          aria-labelledby="about-title"
          className="flex flex-col gap-6 rounded-card bg-surface p-6"
        >
          <Image
            src={photo}
            alt={t.photoAlt}
            sizes="(min-width: 1024px) 38rem, (min-width: 768px) 90vw, 100vw"
            className="aspect-portrait w-full rounded-card object-cover"
            priority
          />
          <div className="flex flex-col gap-3">
            <h1 id="about-title" className="text-heading md:text-display">
              {common.name}
            </h1>
            <p className="text-caption uppercase text-ink-muted">{t.role}</p>
          </div>
          <div className="flex max-w-text flex-col gap-4">
            {t.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="flex flex-col gap-3 border-t border-line pt-4">
            {t.facts.map((f) => (
              <div key={f.label} className="flex flex-col gap-2">
                <dt className="text-caption uppercase text-ink-muted">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <Button href="/cv.pdf" download>
            {common.cvLong}
          </Button>
        </section>

        <div className="flex flex-col gap-6">
          <section id="experience" aria-labelledby="experience-title" className="flex flex-col gap-4">
            <h2 id="experience-title" className="text-heading">
              {t.experienceTitle}
            </h2>
            <Timeline entries={t.experience} />
          </section>
          <section id="education" aria-labelledby="education-title" className="flex flex-col gap-4">
            <h2 id="education-title" className="text-heading">
              {t.educationTitle}
            </h2>
            <Timeline entries={t.education} />
          </section>
        </div>
      </div>

      <section id="approach" aria-labelledby="approach-title" className="flex max-w-text flex-col gap-4">
        <h2 id="approach-title" className="text-heading">
          {t.approachTitle}
        </h2>
        <p>{t.approach}</p>
      </section>

      <section
        id="about-contact"
        aria-labelledby="about-contact-title"
        className="flex flex-col items-start gap-6 rounded-card bg-surface p-6"
      >
        <div className="flex max-w-text flex-col gap-3">
          <h2 id="about-contact-title" className="text-heading">
            {t.ctaTitle}
          </h2>
          <p>{t.cta}</p>
        </div>
        <Button variant="primary" href={localePath(lang, navPaths.contact)}>
          {t.ctaButton}
        </Button>
      </section>
    </div>
  );
}
