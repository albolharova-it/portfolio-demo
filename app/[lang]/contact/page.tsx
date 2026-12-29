import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CopyButton } from "@/components/CopyButton";
import { ContactForm } from "../../contact-form";
import { getDictionary, hasLocale, localePath } from "../../i18n";
import { container, contactLinks, email } from "../../site";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  return {
    title: meta.contactTitle,
    description: meta.contactDescription,
    alternates: { canonical: localePath(lang, "/contact"), languages: { en: "/contact", uk: "/uk/contact" } },
  };
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { contact: t, copy, form } = getDictionary(lang);

  return (
    <div className={`${container} grid items-start gap-8 pb-8 lg:grid-cols-2`}>
      <section id="contact-intro" aria-labelledby="contact-title" className="flex max-w-text flex-col gap-6">
        <div className="flex flex-col gap-3">
          <h1 id="contact-title" className="text-heading md:text-display">
            {t.title}
          </h1>
          <p>{t.intro}</p>
        </div>
        <div className="flex flex-col items-start gap-3">
          <a
            href={`mailto:${email}`}
            className="inline-block rounded-control py-2 text-lead underline underline-offset-4 outline-accent focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {email}
          </a>
          <CopyButton
            text={email}
            label={copy.label}
            copiedLabel={copy.copied}
            copiedStatus={copy.copiedStatus}
            failedStatus={copy.failed}
          />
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
        <p className="text-caption text-ink-muted">{t.reply}</p>
      </section>

      <section id="write" aria-labelledby="write-title" className="flex flex-col gap-4">
        <h2 id="write-title" className="text-heading">
          {t.writeTitle}
        </h2>
        <div className="w-full max-w-text rounded-card border border-line bg-canvas p-6 text-ink">
          <ContactForm formText={form} />
        </div>
      </section>
    </div>
  );
}
