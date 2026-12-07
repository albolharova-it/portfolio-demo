// Shared by the form (client) and the Server Action (server): texts, limit and validation.

/** All form copy lives here — it must match the form texts table (docs/homepage.md, «Тексти форми»). */
export const formText = {
  title: "Tell me about your project",
  name: { label: "Your name", empty: "Enter your name" },
  email: {
    label: "Email",
    hint: "I'll reply to this address",
    empty: "Enter your email",
    invalid: "Enter an email like name@example.com",
  },
  message: {
    label: "Message",
    hint: "What do you need: a website, an app, a redesign?",
    empty: "Write a few words about your project",
    tooLong: "Keep it under 1000 characters",
  },
  submit: "Send request",
  sending: "Sending…",
  success: "Thank you! Your request is sent. I'll reply to your email.",
  again: "Send another request",
  serverError:
    "Something went wrong and the request wasn't sent. Try again or email me at al.malovanets@gmail.com",
};

export const MESSAGE_LIMIT = 1000;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type Values = { name: string; email: string; message: string };
export type Errors = Partial<Record<keyof Values, string>>;

export function validate({ name, email, message }: Values): Errors {
  const errors: Errors = {};
  if (!name.trim()) errors.name = formText.name.empty;
  if (!email.trim()) errors.email = formText.email.empty;
  else if (!EMAIL.test(email.trim())) errors.email = formText.email.invalid;
  if (!message.trim()) errors.message = formText.message.empty;
  else if (message.length > MESSAGE_LIMIT) errors.message = formText.message.tooLong;
  return errors;
}
