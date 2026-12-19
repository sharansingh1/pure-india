"use client";

import { useState, useTransition } from "react";
import { subscribeNewsletter, type NewsletterResult } from "@/lib/newsletter";
import { track } from "@/lib/track";

export default function NewsletterSignup() {
  const [state, setState] = useState<NewsletterResult | null>(null);
  const [isPending, startTransition] = useTransition();

  if (state?.success) {
    return <p className="font-cinzel text-gold text-lg">You&apos;re in — welcome to the rewards program!</p>;
  }

  return (
    <div className="max-w-xl mx-auto">
      <form
        action={(formData) => {
          track("newsletter_signup");
          startTransition(async () => {
            const result = await subscribeNewsletter(null, formData);
            setState(result);
          });
        }}
        className="flex flex-col sm:flex-row gap-3"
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
          placeholder="Email"
          className="flex-1 bg-ink-2 border border-line rounded-sm px-4 py-3 text-ivory placeholder:text-muted/60 focus:outline-none focus:border-gold text-sm font-montserrat"
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone"
          className="flex-1 bg-ink-2 border border-line rounded-sm px-4 py-3 text-ivory placeholder:text-muted/60 focus:outline-none focus:border-gold text-sm font-montserrat"
        />
        <button
          type="submit"
          disabled={isPending}
          className="btn-gold px-8 py-3 rounded-full font-montserrat font-bold text-xs uppercase tracking-[0.2em] whitespace-nowrap"
        >
          {isPending ? "Signing up…" : "Join Rewards"}
        </button>
      </form>
      {state?.success === false && (
        <p className="text-red-400 text-sm font-montserrat mt-3">{state.error}</p>
      )}
      <p className="text-muted/70 text-xs font-montserrat leading-relaxed mt-4">
        By providing your phone number, you are agreeing to participate in the rewards program
        and to be contacted through this number as part of the program. Rewards program
        information is subject to Toast&apos;s Terms of Service and Privacy Statement. Message and
        data rates may apply. Msg frequency varies. Reply STOP to opt out.
        <br />
        This site is protected by reCAPTCHA.
      </p>
    </div>
  );
}
