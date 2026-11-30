"use client";

import { useId, useState, type ChangeEvent, type TextareaHTMLAttributes } from "react";

type Base = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id" | "className" | "disabled" | "maxLength"> & {
  label: string;
  /** Hint under the field (hidden while an error is shown). */
  hint?: string;
  /** Error message. Always shown as text together with the red border and icon. */
  error?: string;
  /** Character limit shown as a counter ("0 / 1000"). Soft: typing past it is allowed, the counter turns red. */
  maxChars?: number;
};

export type TextAreaProps = Base &
  ({ disabled?: false; disabledReason?: never } | { disabled: true; disabledReason: string });

/**
 * Multi-line form field with label, hint, error message and an optional character counter.
 * Same states and tokens as `TextField`.
 */
export function TextArea({
  label,
  hint,
  error,
  maxChars,
  disabled,
  disabledReason,
  rows = 5,
  onChange,
  ...textarea
}: TextAreaProps) {
  const id = useId();
  const noteId = `${id}-note`;
  const countId = `${id}-count`;
  const note = error ?? (disabled ? disabledReason : hint);

  const [count, setCount] = useState(String(textarea.value ?? textarea.defaultValue ?? "").length);
  const length = textarea.value !== undefined ? String(textarea.value).length : count;
  const over = maxChars !== undefined && length > maxChars;

  const state = error
    ? "border-danger bg-surface text-ink"
    : disabled
      ? "cursor-not-allowed border-ink-muted bg-canvas text-ink-muted"
      : "border-ink-muted bg-surface text-ink hover:border-accent";

  const describedBy = [note ? noteId : null, maxChars !== undefined ? countId : null].filter(Boolean).join(" ");

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={`text-caption ${disabled ? "text-ink-muted" : "text-ink"}`}>
        {label}
      </label>

      <div className="relative flex">
        <textarea
          id={id}
          rows={rows}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
            setCount(e.target.value.length);
            onChange?.(e);
          }}
          className={
            "w-full resize-y rounded-card border px-4 py-3 text-body " +
            "placeholder:text-ink-muted outline-accent transition-colors " +
            "focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 " +
            (error ? "pr-8 " : "") +
            state
          }
          {...textarea}
        />
        {error && (
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="pointer-events-none absolute right-3 top-3 size-5 text-danger"
            fill="currentColor"
          >
            <path d="M10 1.667a8.333 8.333 0 1 0 0 16.666 8.333 8.333 0 0 0 0-16.666Zm0 12.5a.833.833 0 1 1 0-1.667.833.833 0 0 1 0 1.667Zm.833-4.167a.833.833 0 0 1-1.666 0V6.667a.833.833 0 0 1 1.666 0V10Z" />
          </svg>
        )}
      </div>

      <div className="flex items-start justify-between gap-4">
        {note ? (
          <p
            id={noteId}
            role={error ? "alert" : undefined}
            className={`text-caption ${error ? "text-danger" : "text-ink-muted"}`}
          >
            {note}
          </p>
        ) : (
          <span />
        )}
        {maxChars !== undefined && (
          <p id={countId} className={`shrink-0 text-caption ${over ? "text-danger" : "text-ink-muted"}`}>
            {length} / {maxChars}
          </p>
        )}
      </div>
    </div>
  );
}
