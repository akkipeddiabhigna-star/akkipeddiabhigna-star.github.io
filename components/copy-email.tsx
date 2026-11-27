"use client";

import { useState } from "react";
import { profile } from "@/content/profile";

/**
 * Email button with copy-to-clipboard and a success state.
 * Falls back gracefully if the Clipboard API is unavailable.
 */
export function CopyEmail() {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setState("copied");
      setTimeout(() => setState("idle"), 2200);
    } catch {
      setState("error");
      setTimeout(() => setState("idle"), 2200);
    }
  }

  return (
    <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
      <a
        href={`mailto:${profile.email}`}
        className="group inline-flex items-center gap-3 rounded-full bg-paper px-6 py-3.5 text-sm font-medium text-ink transition-transform duration-200 hover:-translate-y-0.5"
      >
        {profile.email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center gap-2 rounded-full border border-night-line px-5 py-3.5 text-sm font-medium text-paper/80 transition-colors duration-200 hover:border-paper/40 hover:text-paper"
        aria-live="polite"
      >
        {state === "copied" ? "Copied ✓" : state === "error" ? "Copy failed" : "Copy address"}
      </button>
    </div>
  );
}
