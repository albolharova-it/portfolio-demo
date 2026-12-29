"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { TextArea } from "@/components/TextArea";
import { TextField } from "@/components/TextField";
import { sendRequest } from "./actions";
import { MESSAGE_LIMIT, validate, type FormText, type Values } from "./contact-shared";

export function ContactForm({ formText }: { formText: FormText }) {
  const [values, setValues] = useState<Values>({ name: "", email: "", message: "" });
  const [company, setCompany] = useState(""); // honeypot: real people never see or fill it
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const sendingRef = useRef(false); // set synchronously, so a fast double click can't send twice

  const errors = tried ? validate(values, formText) : {};

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  const set = (field: keyof Values) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [field]: e.target.value }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sendingRef.current) return; // a double click sends once
    setTried(true);
    if (Object.keys(validate(values, formText)).length > 0) {
      // Focus the first field with an error once React has rendered the messages.
      requestAnimationFrame(() =>
        formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
      );
      return;
    }
    sendingRef.current = true;
    setStatus("sending");
    // The server checks the honeypot too: a filled "company" field gets "sent" back and no letter goes out.
    const result = await sendRequest({ ...values, company }).catch(() => ({ ok: false }));
    sendingRef.current = false;
    setStatus(result.ok ? "sent" : "error");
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
