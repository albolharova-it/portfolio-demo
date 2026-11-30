"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { TextArea } from "@/components/TextArea";
import { TextField } from "@/components/TextField";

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

type Values = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

export function validate({ name, email, message }: Values): Errors {
  const errors: Errors = {};
  if (!name.trim()) errors.name = formText.name.empty;
  if (!email.trim()) errors.email = formText.email.empty;
  else if (!EMAIL.test(email.trim())) errors.email = formText.email.invalid;
  if (!message.trim()) errors.message = formText.message.empty;
  else if (message.length > MESSAGE_LIMIT) errors.message = formText.message.tooLong;
  return errors;
}

/**
 * Sends the request. Step 4 of the homework: no email yet, always succeeds.
 * Step 5 replaces this with the Server Action that sends the letter through Resend.
 */
async function send(values: Values): Promise<boolean> {
  void values;
  return true;
}

export function ContactForm() {
  const [values, setValues] = useState<Values>({ name: "", email: "", message: "" });
  const [company, setCompany] = useState(""); // honeypot: real people never see or fill it
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const errors = tried ? validate(values) : {};

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  const set = (field: keyof Values) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [field]: e.target.value }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return; // a double click sends once
    setTried(true);
    if (Object.keys(validate(values)).length > 0) {
      // Focus the first field with an error once React has rendered the messages.
      requestAnimationFrame(() =>
        formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
      );
      return;
    }
    if (company) {
      setStatus("sent"); // bot: pretend it worked, send nothing
      return;
    }
    setStatus("sending");
    const ok = await send(values);
    setStatus(ok ? "sent" : "error");
  }

  if (status === "sent") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="flex flex-col gap-6 outline-none">
        <p className="text-lead">{formText.success}</p>
        <div>
          <Button
            onClick={() => {
              setValues({ name: "", email: "", message: "" });
              setTried(false);
              setStatus("idle");
            }}
          >
            {formText.again}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} aria-labelledby="form-title" className="flex flex-col gap-6">
      <h3 id="form-title" className="text-lead">
        {formText.title}
      </h3>
      <TextField
        label={formText.name.label}
        name="name"
        autoComplete="name"
        value={values.name}
        onChange={set("name")}
        error={errors.name}
      />
      <TextField
        label={formText.email.label}
        name="email"
        type="email"
        autoComplete="email"
        inputMode="email"
        value={values.email}
        onChange={set("email")}
        hint={formText.email.hint}
        error={errors.email}
      />
      <TextArea
        label={formText.message.label}
        name="message"
        maxChars={MESSAGE_LIMIT}
        value={values.message}
        onChange={set("message")}
        hint={formText.message.hint}
        error={errors.message}
      />

      {/* Honeypot: hidden from people and screen readers, bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-full size-px overflow-hidden">
        <label>
          Company
          <input
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </label>
      </div>

      {status === "error" && (
        <p role="alert" className="text-caption text-danger">
          {formText.serverError}
        </p>
      )}

      <div>
        <Button variant="primary" type="submit">
          {status === "sending" ? formText.sending : formText.submit}
        </Button>
      </div>
    </form>
  );
}
