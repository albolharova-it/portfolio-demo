// Shared by the form (client) and the Server Action (server): texts, limit and validation.

import { en, type Dictionary } from "./i18n/en";

/** Form copy comes from the dictionaries (app/i18n); the server only checks values, so it uses the English texts. */
export type FormText = Dictionary["form"];

export const MESSAGE_LIMIT = 1000;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type Values = { name: string; email: string; message: string };
export type Errors = Partial<Record<keyof Values, string>>;

export function validate({ name, email, message }: Values, formText: FormText = en.form): Errors {
  const errors: Errors = {};
  if (!name.trim()) errors.name = formText.name.empty;
  if (!email.trim()) errors.email = formText.email.empty;
  else if (!EMAIL.test(email.trim())) errors.email = formText.email.invalid;
  if (!message.trim()) errors.message = formText.message.empty;
  else if (message.length > MESSAGE_LIMIT) errors.message = formText.message.tooLong;
  return errors;
}
