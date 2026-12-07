"use server";

import { Resend } from "resend";
import { validate, type Values } from "./contact-shared";

/** Where requests from the contact form arrive. */
const TO = "al.malovanets@gmail.com";
/** Resend's shared test sender; works until a own domain is verified in Resend. */
const FROM = "Portfolio <onboarding@resend.dev>";

/**
 * Contact form → email through Resend.
 * Reachable by direct POST, so it re-checks everything the form checks.
 * The key is read from RESEND_API_KEY (.env.local locally, Vercel env in production) and never sent to the browser.
 */
export async function sendRequest(input: Values & { company?: string }): Promise<{ ok: boolean }> {
  const values: Values = {
    name: String(input.name ?? "").trim(),
    email: String(input.email ?? "").trim(),
    message: String(input.message ?? ""),
  };

  if (input.company) return { ok: true }; // honeypot filled: a bot, answer "sent" and send nothing
  if (Object.keys(validate(values)).length > 0) return { ok: false };

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("Contact form: RESEND_API_KEY is not set");
    return { ok: false };
  }

  const { error } = await new Resend(key).emails.send({
    from: FROM,
    to: TO,
    replyTo: values.email, // «Reply» in the mail client answers the person who wrote
    subject: `Portfolio request from ${values.name}`,
    text: `${values.message}\n\n— ${values.name} <${values.email}>`,
  });

  if (error) {
    console.error("Contact form: Resend error", error.name, error.message);
    return { ok: false };
  }
  return { ok: true };
}
