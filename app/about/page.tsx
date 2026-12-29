import type { Metadata } from "next";
import Image from "next/image";
import photo from "@/assets/photo.jpg";
import { Button } from "@/components/Button";
import { container } from "../site";

export const metadata: Metadata = {
  title: "About",
  description: "Alina Bolharova: UI/UX designer in Warsaw. Experience, education and how I work.",
};

type TimelineEntry = { period: string; title: string; text: string };

const experience: TimelineEntry[] = [
  {
    period: "2025 – now",
    title: "Freelance UI/UX Designer",
    text: "Websites and mobile apps for clients and personal projects: UX research, user flows, wireframes, UI, prototypes and design systems.",
  },
  {
    period: "2022 – now",
    title: "Client experience and management",
    text: "From administrator to salon and clinic director: team and client management, social media, daily operations.",
  },
];

const education: TimelineEntry[] = [
  { period: "2026", title: "IT School", text: "UI/UX Engineering" },
  { period: "2026", title: "Frusia.pro", text: "UI/UX Design" },
  { period: "2025 – 2026", title: "GoIT", text: "UI/UX Design" },
  { period: "2018 – 2021", title: "Uman National University of Horticulture", text: "University degree" },
];

const facts = [
  { label: "Location", value: "Warsaw, Poland" },
  { label: "Role", value: "UI/UX Designer" },
  { label: "Languages", value: "Ukrainian (native), English (B2), Polish (upper-intermediate)" },
];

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

export default function AboutPage() {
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
            alt="Alina Bolharova, UI/UX designer"
            sizes="(min-width: 1024px) 38rem, (min-width: 768px) 90vw, 100vw"
            className="aspect-portrait w-full rounded-card object-cover"
            priority
          />
          <div className="flex flex-col gap-3">
            <h1 id="about-title" className="text-heading md:text-display">
              Alina Bolharova
            </h1>
            <p className="text-caption uppercase text-ink-muted">UI/UX Designer · Warsaw</p>
          </div>
          <div className="flex max-w-text flex-col gap-4">
            <p>
              I design interfaces for brands that sell online: a clear catalog, a simple cart, a fast checkout. A year of
              hands-on work on websites and mobile apps, from research to a finished design system.
            </p>
            <p>
              Years in client service taught me what customers actually struggle with. I bring that into every screen I
              design.
            </p>
          </div>
          <dl className="flex flex-col gap-3 border-t border-line pt-4">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col gap-2">
                <dt className="text-caption uppercase text-ink-muted">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <Button href="/cv.pdf" download>
            Download CV ↓
          </Button>
        </section>

        <div className="flex flex-col gap-6">
          <section id="experience" aria-labelledby="experience-title" className="flex flex-col gap-4">
            <h2 id="experience-title" className="text-heading">
              Experience
            </h2>
            <Timeline entries={experience} />
          </section>
          <section id="education" aria-labelledby="education-title" className="flex flex-col gap-4">
            <h2 id="education-title" className="text-heading">
              Education
            </h2>
            <Timeline entries={education} />
          </section>
        </div>
      </div>

      <section id="approach" aria-labelledby="approach-title" className="flex max-w-text flex-col gap-4">
        <h2 id="approach-title" className="text-heading">
          How I work
        </h2>
        <p>
          I find what blocks the purchase, shorten the path to the order, give each screen one clear main action, and
          collect it all in a UI kit that developers can use. Figma and FigJam are my main tools.
        </p>
      </section>

      <section
        id="about-contact"
        aria-labelledby="about-contact-title"
        className="flex flex-col items-start gap-6 rounded-card bg-surface p-6"
      >
        <div className="flex max-w-text flex-col gap-3">
          <h2 id="about-contact-title" className="text-heading">
            Have a project?
          </h2>
          <p>
            I’m open to full-time, project and remote work. Describe your project, and I’ll reply with questions or a
            plan.
          </p>
        </div>
        <Button variant="primary" href="/contact">
          Contact me
        </Button>
      </section>
    </div>
  );
}
