import type { Metadata } from "next";
import { CopyButton } from "@/components/CopyButton";
import { ContactForm } from "../contact-form";
import { container, contactLinks, email } from "../site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to Alina Bolharova: by email, in a message or with the project form.",
};

export default function ContactPage() {
  return (
    <div className={`${container} grid items-start gap-8 pb-8 lg:grid-cols-2`}>
      <section id="contact-intro" aria-labelledby="contact-title" className="flex max-w-text flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h1 id="contact-title" className="text-heading md:text-display">
            Contact
          </h1>
          <p>Open to full-time, project and remote work. Write to me about your project.</p>
        </div>
        <div className="flex flex-col items-start gap-3">
          <a
            href={`mailto:${email}`}
            className="inline-block rounded-control py-2 text-lead underline underline-offset-4 outline-accent focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {email}
          </a>
          <CopyButton text={email} />
        </div>
        <ul className="flex flex-wrap gap-x-6 uppercase">
          {contactLinks.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-control py-2 underline-offset-4 outline-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {l.label} ↗
              </a>
            </li>
          ))}
        </ul>
        <p className="text-caption text-ink-muted">I reply the same or the next working day.</p>
      </section>

      <section id="write" aria-labelledby="write-title" className="flex flex-col gap-4">
        <h2 id="write-title" className="text-heading">
          Write a message
        </h2>
        <div className="w-full max-w-text rounded-card border border-line bg-canvas p-6 text-ink">
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
