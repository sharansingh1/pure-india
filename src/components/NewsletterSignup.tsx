"use client";

import { useState, useTransition } from "react";
import { subscribeNewsletter, type NewsletterResult } from "@/lib/newsletter";
import { track } from "@/lib/track";

export default function NewsletterSignup() {
  const [state, setState] = useState<NewsletterResult | null>(null);
  const [isPending, startTransition] = useTransition();

  if (state?.success) {
    return <p className="font-cinzel text-gold text-lg">You&apos;re on the list — thank you!</p>;
  }

  return (
    <form
      action={(formData) => {
        track("newsletter_signup");
        startTransition(async () => {
          const result = await subscribeNewsletter(null, formData);
          setState(result);
        });
      }}
      className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto"
    >
      <input
        type="text"
        name="honeypot"
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px] opacity-0 h-0 w-0"
        aria-hidden="true"
      />
      <input
        type="email"
        name="email"
        required
        placeholder="Your email"
        className="flex-1 bg-ink-2 border border-line rounded-sm px-4 py-3 text-ivory placeholder:text-muted/60 focus:outline-none focus:border-gold text-sm font-montserrat"
      />
      <input
        type="tel"
        name="phone"
        placeholder="Phone (optional)"
        className="flex-1 bg-ink-2 border border-line rounded-sm px-4 py-3 text-ivory placeholder:text-muted/60 focus:outline-none focus:border-gold text-sm font-montserrat"
      />
      <button
        type="submit"
        disabled={isPending}
        className="px-8 py-3 bg-gold hover:bg-gold-bright disabled:opacity-60 text-ink font-montserrat font-bold text-xs uppercase tracking-[0.2em] rounded-full transition-all duration-300 whitespace-nowrap"
      >
        {isPending ? "Signing up…" : "Sign Up"}
      </button>
      {state?.success === false && (
        <p className="text-red-400 text-sm font-montserrat">{state.error}</p>
      )}
    </form>
  );
}
