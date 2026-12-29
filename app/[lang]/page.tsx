import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import photo from "@/assets/photo.jpg";
import { Button } from "@/components/Button";
import { WorkCard } from "@/components/WorkCard";
import { ContactForm } from "../contact-form";
import { getDictionary, hasLocale, localePath, type Locale } from "../i18n";
import type { Dictionary } from "../i18n/en";
import { container, contactLinks, email, navPaths } from "../site";

type Text = Dictionary["home"];

const caseBase = [
  { number: "01", title: "Lasunka", id: "lasunka" },
  { number: "02", title: "BalanceFIT", id: "balancefit" },
];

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

function SelectedWork({ t }: { t: Text["work"] }) {
  const cases = caseBase.map((c, i) => ({ ...c, type: t.cases[i].type, href: `#${c.id}` }));
  return (
    <section aria-labelledby="work-title" className="flex w-full flex-col gap-6">
      <h2 id="work-title" className="text-caption uppercase">
        {t.title}
      </h2>
      <div className="relative aspect-square w-full max-w-md self-center overflow-hidden rounded-full bg-accent">
        <Grooves />
        <div className="absolute inset-0 grid grid-rows-3 place-items-center p-8">
          <CaseLink {...cases[0]} />
          <div className="flex aspect-square w-2/5 flex-col items-center justify-center gap-2 rounded-full bg-canvas text-center text-ink">
            <span className="text-body">{t.count}</span>
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
            <span className="text-caption uppercase">{t.caption}</span>
          </div>
          <CaseLink {...cases[1]} />
        </div>
      </div>
      {/* Interface previews (mentor note 2). Covers come with the Lasunka and BalanceFIT screenshots. */}
      <ul className="grid gap-4 md:grid-cols-2">
        {cases.map((c) => (
          <li key={c.number}>
            <WorkCard number={c.number} title={c.title} type={c.type} href={c.href} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function CaseStudy({
  id,
  number,
  labels,
  item,
}: {
  id: string;
  number: string;
  labels: { didLabel: string; focusLabel: string };
  item: Text["cases"]["items"][number];
}) {
  const { title, meta, summary, contextLabel, problem, did, focus } = item;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex max-w-text flex-col gap-4">
      <p className="text-body">{number}</p>
      <div className="flex flex-col gap-2">
        <h2 id={`${id}-title`} className="text-heading">
          {title}
        </h2>
        <p className="text-caption uppercase text-ink-muted">{meta}</p>
      </div>
      <p className="text-lead">{summary}</p>
      <p>
        <span className="text-ink-muted">{contextLabel}: </span>
        {problem}
      </p>
      <div className="flex flex-col gap-3 border-t border-line pt-4">
        <h3 className="text-caption uppercase text-ink-muted">{labels.didLabel}</h3>
        <ul className="flex flex-col gap-2">
          {did.map((d) => (
            <li key={d} className="flex gap-3">
              <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-accent" />
              {d}
            </li>
          ))}
        </ul>
      </div>
      <p className="text-caption uppercase text-ink-muted">
        <span className="sr-only">{labels.focusLabel}</span>
        {focus.join(" · ")} · Figma
      </p>
    </section>
  );
}

function Cases({ t }: { t: Text["cases"] }) {
  return (
    <div className={`${container} grid gap-8 py-8 md:grid-cols-2`}>
      {caseBase.map((c, i) => (
        <CaseStudy key={c.id} id={c.id} number={c.number} labels={t} item={t.items[i]} />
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
  return { alternates: { canonical: localePath(lang, "/"), languages: { en: "/", uk: "/uk" } } };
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
            <Button variant="primary" href="#lasunka">
              {t.home.intro.viewCase}
            </Button>
            <Button href="#contact">{t.home.intro.contactMe}</Button>
          </div>
        </section>

        <div id="work" className="grid">
          <SelectedWork t={t.home.work} />
        </div>
      </div>

      <Ticker t={t.home.ticker} />
      <Cases t={t.home.cases} />
      <HowIWork t={t.home.process} />
      <About lang={lang} t={t.home.about} />
      <Contact lang={lang} t={t.home.contact} form={t.form} />
    </>
  );
}
