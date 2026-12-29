"use client";

import { useEffect, useState } from "react";
import { Button } from "./Button";

export type CopyButtonProps = {
  /** Text put on the clipboard. */
  text: string;
  /** Button label before copying. */
  label?: string;
  /** Texts in the page language; default English. */
  copiedLabel?: string;
  copiedStatus?: string;
  failedStatus?: string;
};

/**
 * Secondary button that copies `text` to the clipboard. After a click the label says «Copied ✓» for two seconds
 * and a status message is announced to screen readers; if the browser refuses, the message says so.
 */
export function CopyButton({
  text,
  label = "Copy email",
  copiedLabel = "Copied ✓",
  copiedStatus = "Email copied to the clipboard",
  failedStatus = "Couldn’t copy. Select the address and copy it by hand.",
}: CopyButtonProps) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(t);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-3">
      <Button onClick={copy}>{state === "copied" ? copiedLabel : label}</Button>
      <span role="status" className={state === "failed" ? "text-caption text-danger" : "sr-only"}>
        {state === "copied" && copiedStatus}
        {state === "failed" && failedStatus}
      </span>
    </span>
  );
}
