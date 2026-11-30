import Image from "next/image";
import Link from "next/link";
import photo from "@/assets/photo.jpg";
import { Button } from "@/components/Button";
import { Nav } from "@/components/Nav";
import { WorkCard } from "@/components/WorkCard";
import { ContactForm } from "./contact-form";

/** Shared section container: page width and side gutters (see CLAUDE.md, «Розкладка»). */
const container = "mx-auto w-full max-w-page px-6 md:px-8";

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

const skills = [
  "UX research and analysis",
  "User flows and information architecture",
  "Wireframing and prototyping",
  "UI design",
  "Design systems and components",
  "Responsive and mobile design",
  "Usability testing",
];

const tools = ["Figma", "FigJam", "Figma AI", "ChatGPT / Claude", "Adobe Photoshop", "Adobe Illustrator"];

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

function LabeledList({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-lead">{label}</h3>
      <ul className="flex flex-col gap-2 text-caption uppercase">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className={`${container} grid gap-8 py-8 md:grid-cols-2 lg:grid-cols-3`}
    >
      <div className="flex flex-col gap-6 rounded-card bg-surface p-6 md:self-start">
        <Image
          src={photo}
          alt="Alina Bolharova"
          sizes="(min-width: 1024px) 26rem, (min-width: 768px) 50vw, 100vw"
          className="aspect-portrait w-full rounded-card object-cover"
        />
        <h2 id="about-title" className="text-heading">
          About (me)
        </h2>
        <p>
          UI/UX designer with a year of hands-on work on websites and mobile apps, from research to a design system in
          Figma. Years in client experience taught me to listen to people and work closely with teams.
        </p>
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
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="text-lead">Experience</h3>
        <Timeline entries={experience} />
        <h3 className="text-lead">Education</h3>
        <Timeline entries={education} />
      </div>

      <div className="grid content-start gap-8 md:col-span-2 md:grid-cols-2 lg:col-span-1 lg:grid-cols-1">
        <LabeledList label="Skills" items={skills} />
        <LabeledList label="Tools" items={tools} />
      </div>
    </section>
  );
}

const contactLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/alina-bolharova-32a329404" },
  { label: "Behance", href: "https://www.behance.net/81f51941" },
  { label: "Telegram", href: "https://t.me/alinabolharova" },
];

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
            href="mailto:al.malovanets@gmail.com"
            className={
              "self-start rounded-control text-lead underline underline-offset-4 " +
              "outline-canvas focus-visible:outline-2 focus-visible:outline-offset-2"
            }
          >
            al.malovanets@gmail.com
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
        </div>
      </div>
    </section>
  );
}

/** Site footer: copyright, channels and a way back to the top. */
function Footer() {
  const link =
    "inline-block rounded-control py-2 underline-offset-4 hover:underline " +
    "outline-canvas focus-visible:outline-2 focus-visible:outline-offset-2";
  return (
    <footer className="border-t border-ink-muted bg-accent text-canvas">
      <div
        className={`${container} flex flex-col gap-2 py-6 text-caption md:flex-row md:flex-wrap md:items-center md:justify-between`}
      >
        <p>© 2026 Alina Bolharova</p>
        <ul className="flex flex-wrap gap-x-6 uppercase">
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
      <a
        href="#content"
        className={
          "sr-only rounded-control bg-accent px-4 py-2 text-canvas outline-accent " +
          "focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus-visible:outline-2 focus-visible:outline-offset-2"
        }
      >
        Skip to content
      </a>
      <header id="top" className={`${container} flex flex-wrap items-center gap-x-4 gap-y-4 py-6 md:gap-x-6`}>
        <Link
          href="/"
          className="order-1 mr-auto rounded-control text-lead outline-accent focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Alina Bolharova
        </Link>
        <div className="order-3 w-full lg:order-2 lg:w-auto">
          <Nav
            items={[
              { label: "Work", href: "#work" },
              { label: "About", href: "#about" },
              { label: "Contact", href: "#contact" },
            ]}
          />
        </div>
        <div className="order-2 lg:order-3">
          <Button size="sm" href="/cv.pdf" download>
            <span className="sr-only md:not-sr-only">Download </span>CV ↓
          </Button>
        </div>
      </header>

      <main id="content" tabIndex={-1} className="flex flex-1 flex-col outline-none">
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
      </main>
      <Footer />
    </>
  );
}
