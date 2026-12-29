import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import photo from "@/assets/photo.jpg";
import { Button } from "@/components/Button";
import { WorkCard } from "@/components/WorkCard";
import { ContactForm } from "../contact-form";
import { cases } from "@/content/cases";
import { getDictionary, hasLocale, localePath, type Locale } from "../i18n";
import type { Dictionary } from "../i18n/en";
import { buildMetadata } from "../seo";
import { container, contactLinks, email, navPaths } from "../site";

type Text = Dictionary["home"];

/** Short title of a case for the record and the cards: the name before « — ». */
const shortTitle = (title: string) => title.split(" — ")[0];

/** Concentric grooves of the record; drawn in the current text colour. */
function Grooves() {
  const radii = [44, 51, 58, 65, 72, 79, 86];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      className="absolute inset-0 size-full text-canvas opacity-25"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.35"
    >
      {radii.map((r) => (
        <circle key={r} cx="100" cy="100" r={r} />
      ))}
    </svg>
  );
}

function CaseLink({ number, title, type, href }: { number: string; title: string; type: string; href: string }) {
  return (
    <Link
      href={href}
      className={
        "group flex items-baseline gap-3 rounded-control text-canvas " +
        "outline-canvas focus-visible:outline-2 focus-visible:outline-offset-2"
      }
    >
      <span className="text-body">{number}</span>
      <span className="flex flex-col">
        <span className="text-lead underline-offset-4 group-hover:underline">{title}</span>
        <span className="text-caption">{type}</span>
      </span>
    </Link>
  );
}

function SelectedWork({ lang, t }: { lang: Locale; t: Text["work"] }) {
  const items = cases.map((c, i) => ({
    number: c.number,
    title: shortTitle(c.text[lang].title),
    type: t.cases[i].type,
    href: localePath(lang, `/cases/${c.slug}`),
    cover: { src: c.cover.src, alt: c.text[lang].coverAlt },
  }));
  return (
    <section aria-labelledby="work-title" className="flex w-full flex-col gap-6">
      <h2 id="work-title" className="text-caption uppercase">
        {t.title}
      </h2>
      <div className="relative aspect-square w-full max-w-md self-center overflow-hidden rounded-full bg-accent">
        <Grooves />
        <div className="absolute inset-0 grid grid-rows-3 place-items-center p-8">
          <CaseLink {...items[0]} />
          <div className="flex aspect-square w-2/5 flex-col items-center justify-center gap-2 rounded-full bg-canvas text-center text-ink">
            <span className="text-body">{t.count}</span>
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
            <span className="text-caption uppercase">{t.caption}</span>
          </div>
          <CaseLink {...items[1]} />
        </div>
      </div>
      <ul className="grid gap-4 md:grid-cols-2">
        {items.map((c) => (
          <li key={c.number}>
            <WorkCard number={c.number} title={c.title} type={c.type} href={c.href} cover={c.cover} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function CaseStudy({
  lang,
  slug,
  number,
  item,
}: {
  lang: Locale;
  slug: string;
  number: string;
  item: Text["cases"]["items"][number];
}) {
  const { title, meta, summary, contextLabel, problem, link } = item;
  const href = localePath(lang, `/cases/${slug}`);
  return (
    <section
      id={slug}
      aria-labelledby={`${slug}-title`}
      className="group relative flex flex-col items-start gap-4 rounded-card bg-surface p-6"
    >
      <p className="text-body">{number}</p>
      <div className="flex flex-col gap-2">
        <h2 id={`${slug}-title`} className="text-heading">
          {/* The link stretches over the whole card (::after), so a click anywhere opens the case. */}
          <Link
            href={href}
            className={
              "rounded-card underline-offset-4 outline-accent group-hover:underline " +
              "after:absolute after:inset-0 after:rounded-card focus-visible:outline-2 focus-visible:outline-offset-2"
            }
          >
            {title}
          </Link>
        </h2>
        <p className="text-caption uppercase text-ink-muted">{meta}</p>
      </div>
      <p className="max-w-text text-lead">{summary}</p>
      <p className="max-w-text">
        <span className="text-ink-muted">{contextLabel}: </span>
        {problem}
      </p>
      {/* Same address as the title link: a visible button for those who look for one. */}
      <div className="relative">
        <Button href={href}>{link}</Button>
      </div>
    </section>
  );
}

function Cases({ lang, t }: { lang: Locale; t: Text["cases"] }) {
  return (
    <div className={`${container} grid gap-8 py-8 md:grid-cols-2`}>
      {cases.map((c, i) => (
        <CaseStudy key={c.slug} lang={lang} slug={c.slug} number={c.number} item={t.items[i]} />
      ))}
    </div>
  );
}

function HowIWork({ t }: { t: Text["process"] }) {
  return (
    <section id="process" aria-labelledby="process-title" className={`${container} flex flex-col gap-6 py-8`}>
      <h2 id="process-title" className="text-heading">
        {t.title}
      </h2>
      <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {t.steps.map((step, i) => (
          <li key={step.title} className="flex flex-col gap-3 rounded-card bg-surface p-6">
            <span className="text-caption text-ink-muted">0{i + 1}</span>
            <h3 className="text-lead">{step.title}</h3>
            <p>{step.text}</p>
            <p className="mt-auto self-start rounded-control bg-accent px-3 py-2 text-caption text-canvas">
              <span className="sr-only">{t.outputLabel}</span>
              {step.output}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function About({ lang, t }: { lang: Locale; t: Text["about"] }) {
  return (
    <section id="about" aria-labelledby="about-title" className={`${container} py-8`}>
      <div className="flex flex-col gap-6 rounded-card bg-surface p-6 md:grid md:grid-cols-2 md:items-center md:gap-8">
        <Image
          src={photo}
          alt={t.photoAlt}
          sizes="(min-width: 1280px) 36rem, (min-width: 768px) 45vw, 100vw"
          className="aspect-portrait w-full rounded-card object-cover"
        />
        <div className="flex max-w-text flex-col items-start gap-6">
          <h2 id="about-title" className="text-heading">
            {t.title}
          </h2>
          <p>{t.text}</p>
          <Button href={localePath(lang, navPaths.about)}>{t.link}</Button>
        </div>
      </div>
    </section>
  );
}

function Contact({ lang, t, form }: { lang: Locale; t: Text["contact"]; form: Dictionary["form"] }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-accent text-canvas">
      <div className={`${container} grid gap-8 py-8 lg:grid-cols-2`}>
        <div className="flex flex-col gap-6">
          <h2 id="contact-title" className="text-heading">
            {t.title}
          </h2>
          <p className="max-w-text">{t.text}</p>
          <a
            href={`mailto:${email}`}
            className={
              "self-start rounded-control text-lead underline underline-offset-4 " +
              "outline-canvas focus-visible:outline-2 focus-visible:outline-offset-2"
            }
          >
            {email}
          </a>
          <ul className="flex flex-wrap gap-x-6">
            {contactLinks.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    "inline-block rounded-control py-2 uppercase underline-offset-4 hover:underline " +
                    "outline-canvas focus-visible:outline-2 focus-visible:outline-offset-2"
                  }
                >
                  {l.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="w-full max-w-text rounded-card bg-canvas p-6 text-ink">
          <ContactForm formText={form} />
          <p className="mt-6 border-t border-line pt-4 text-caption">
            {t.more}{" "}
            <Link
              href={localePath(lang, navPaths.contact)}
              className="inline-block rounded-control py-2 underline underline-offset-4 outline-accent focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              {t.moreLink}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

function Ticker({ t }: { t: Text["ticker"] }) {
  const line = t.tags.join(" · ");
  return (
    <aside aria-label={t.label} className="overflow-hidden bg-accent py-6 text-canvas">
      <p className="whitespace-nowrap px-8 text-caption uppercase">
        {line} · <span aria-hidden="true">{line} · {line}</span>
      </p>
    </aside>
  );
}

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return buildMetadata({ lang, path: "/" });
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <div className={`${container} grid items-start gap-8 pb-8 lg:grid-cols-2`}>
        <section id="intro" aria-labelledby="intro-title" className="flex max-w-text flex-col gap-6 lg:self-center">
          <div className="flex flex-col gap-3">
            <h1 id="intro-title" className="text-heading md:text-display">
              {t.home.intro.title}
            </h1>
            <p className="text-caption text-ink-muted">{t.home.intro.subtitle}</p>
          </div>
          <div className="grid gap-4 md:flex md:flex-wrap">
            <Button variant="primary" href={localePath(lang, "/cases/lasunka")}>
              {t.home.intro.viewCase}
            </Button>
            <Button href="#contact">{t.home.intro.contactMe}</Button>
          </div>
        </section>

        <div id="work" className="grid">
          <SelectedWork lang={lang} t={t.home.work} />
        </div>
      </div>

      <Ticker t={t.home.ticker} />
      <Cases lang={lang} t={t.home.cases} />
      <HowIWork t={t.home.process} />
      <About lang={lang} t={t.home.about} />
      <Contact lang={lang} t={t.home.contact} form={t.form} />
    </>
  );
}
