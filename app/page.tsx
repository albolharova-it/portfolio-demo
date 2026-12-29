import Image from "next/image";
import Link from "next/link";
import photo from "@/assets/photo.jpg";
import { Button } from "@/components/Button";
import { WorkCard } from "@/components/WorkCard";
import { ContactForm } from "./contact-form";
import { container, contactLinks, email } from "./site";

const cases = [
  { number: "01", title: "Lasunka", type: "website + app", href: "#lasunka" },
  { number: "02", title: "BalanceFIT", type: "mobile app", href: "#balancefit" },
];

const tags = ["UX/UI design", "E-commerce", "Mobile apps", "Catalog → Cart → Checkout", "Figma", "Framer"];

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

function CaseLink({ number, title, type, href }: (typeof cases)[number]) {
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

function SelectedWork() {
  return (
    <section aria-labelledby="work-title" className="flex w-full flex-col gap-6">
      <h2 id="work-title" className="text-caption uppercase">
        ( Selected work )
      </h2>
      <div className="relative aspect-square w-full max-w-md self-center overflow-hidden rounded-full bg-accent">
        <Grooves />
        <div className="absolute inset-0 grid grid-rows-3 place-items-center p-8">
          <CaseLink {...cases[0]} />
          <div className="flex aspect-square w-2/5 flex-col items-center justify-center gap-2 rounded-full bg-canvas text-center text-ink">
            <span className="text-body">2 cases</span>
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
            <span className="text-caption uppercase">Concepts · 2026</span>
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

const caseStudies = [
  {
    id: "lasunka",
    number: "01",
    title: "Lasunka — website + app",
    meta: "Concept redesign",
    summary: "There was no online ordering. The redesign makes an order possible in 3–4 steps.",
    contextLabel: "Problem",
    problem: "The order button was hard to find, there was too much information and no clear hierarchy.",
    did: [
      "UX analysis of usability and navigation",
      "A faster, simpler ordering flow",
      "Wireframes and high-fidelity UI",
      "Visual style and design system",
      "Responsive layouts and a Figma prototype",
    ],
    focus: ["UX research", "User flow", "Wireframes", "UI design", "Prototyping", "Design system", "Responsive design"],
  },
  {
    id: "balancefit",
    number: "02",
    title: "BalanceFIT — mobile app",
    meta: "Concept · Solo project",
    summary: "Onboarding in 3–4 steps leads to a personal plan.",
    contextLabel: "About",
    problem: "A fitness and nutrition app that helps people follow personal workout programs and keep healthy habits.",
    did: [
      "Research of user needs and key scenarios",
      "User flows and information architecture",
      "Wireframes and interactive prototypes",
      "The complete mobile UI and design system",
      "Key screens: workouts, progress tracking, personal plans",
    ],
    focus: ["UX research", "Information architecture", "User flow", "Wireframes", "UI design", "Mobile design"],
  },
];

function CaseStudy({ id, number, title, meta, summary, contextLabel, problem, did, focus }: (typeof caseStudies)[number]) {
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
        <h3 className="text-caption uppercase text-ink-muted">What I did</h3>
        <ul className="flex flex-col gap-2">
          {did.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <p className="text-caption uppercase text-ink-muted">
        <span className="sr-only">Focus: </span>
        {focus.join(" · ")} · Figma
      </p>
    </section>
  );
}

function Cases() {
  return (
    <div className={`${container} grid gap-8 py-8 md:grid-cols-2`}>
      {caseStudies.map((c) => (
        <CaseStudy key={c.id} {...c} />
      ))}
    </div>
  );
}

const processSteps = [
  { title: "Analysis", text: "What blocks the purchase.", output: "User flow" },
  { title: "Path to order", text: "Fewest steps to checkout.", output: "Wireframes" },
  { title: "Hierarchy", text: "One clear main action.", output: "Layouts" },
  { title: "UI kit", text: "Consistent, ready for dev.", output: "Figma UI kit" },
];

function HowIWork() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className={`${container} flex flex-col gap-6 py-8`}
    >
      <h2 id="process-title" className="text-heading">
        How I work
      </h2>
      <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step, i) => (
          <li key={step.title} className="flex flex-col gap-3 rounded-card bg-surface p-6">
            <span className="text-caption text-ink-muted">0{i + 1}</span>
            <h3 className="text-lead">{step.title}</h3>
            <p>{step.text}</p>
            <p className="mt-auto self-start rounded-control bg-accent px-3 py-2 text-caption text-canvas">
              <span className="sr-only">Output: </span>
              {step.output}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function About() {
  return (
    <section id="about" aria-labelledby="about-title" className={`${container} py-8`}>
      <div className="flex flex-col gap-6 rounded-card bg-surface p-6 md:grid md:grid-cols-2 md:items-center md:gap-8">
        <Image
          src={photo}
          alt="Alina Bolharova, UI/UX designer"
          sizes="(min-width: 1280px) 36rem, (min-width: 768px) 45vw, 100vw"
          className="aspect-portrait w-full rounded-card object-cover"
        />
        <div className="flex max-w-text flex-col items-start gap-6">
          <h2 id="about-title" className="text-heading">
            About (me)
          </h2>
          <p>
            I’m a UI/UX designer in Warsaw with a year of hands-on work on websites and mobile apps, from research to a
            design system in Figma. Years in client experience taught me to listen to people and work closely with
            teams.
          </p>
          <Button href="/about">More about me</Button>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-accent text-canvas">
      <div className={`${container} grid gap-8 py-8 lg:grid-cols-2`}>
        <div className="flex flex-col gap-6">
          <h2 id="contact-title" className="text-heading">
            Contact
          </h2>
          <p className="max-w-text">Open to full-time, project and remote work.</p>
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
          <ContactForm />
          <p className="mt-6 border-t border-line pt-4 text-caption">
            Prefer email or another channel?{" "}
            <Link
              href="/contact"
              className="inline-block rounded-control py-2 underline underline-offset-4 outline-accent focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              See all contact options
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

function Ticker() {
  const line = tags.join(" · ");
  return (
    <aside aria-label="What I do" className="overflow-hidden bg-accent py-6 text-canvas">
      <p className="whitespace-nowrap px-8 text-caption uppercase">
        {line} · <span aria-hidden="true">{line} · {line}</span>
      </p>
    </aside>
  );
}

export default function Home() {
  return (
    <>
      <div className={`${container} grid items-start gap-8 pb-8 lg:grid-cols-2`}>
        <section id="intro" aria-labelledby="intro-title" className="flex max-w-text flex-col gap-6 lg:self-center">
          <div className="flex flex-col gap-3">
            <h1 id="intro-title" className="text-heading md:text-display">
              UI/UX designer for brands that sell online: a clear catalog, a simple cart, a fast checkout.
            </h1>
            <p className="text-caption text-ink-muted">
              UI/UX Designer · Warsaw · Open to full-time, project and remote work.
            </p>
          </div>
          <div className="grid gap-4 md:flex md:flex-wrap">
            <Button variant="primary" href="#lasunka">
              View Lasunka case
            </Button>
            <Button href="#contact">Contact me</Button>
          </div>
        </section>

        <div id="work" className="grid">
          <SelectedWork />
        </div>
      </div>

      <Ticker />
      <Cases />
      <HowIWork />
      <About />
      <Contact />
    </>
  );
}
