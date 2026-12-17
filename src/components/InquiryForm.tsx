"use client";

import { useState, useTransition } from "react";
import { submitInquiry, type InquiryResult } from "@/lib/inquiry";
import { track } from "@/lib/track";

type FormType = "event" | "catering" | "reservation" | "contact";

const trackEventFor: Record<FormType, Parameters<typeof track>[0]> = {
  event: "submit_event_inquiry",
  catering: "submit_catering",
  reservation: "submit_reservation",
  contact: "submit_event_inquiry",
};

const inputClass =
  "w-full bg-ink-2 border border-line rounded-sm px-4 py-3 text-ivory placeholder:text-muted/60 focus:outline-none focus:border-gold text-sm font-montserrat";
const labelClass = "block text-xs uppercase tracking-wide text-muted mb-1.5 font-montserrat";

export default function InquiryForm({
  type,
  prefillSpace,
}: {
  type: FormType;
  prefillSpace?: "Banquet Hall" | "Restaurant" | "Lounge" | "Not sure";
}) {
  const [state, setState] = useState<InquiryResult | null>(null);
  const [isPending, startTransition] = useTransition();

  if (state?.success) {
    return (
      <div className="bg-ink-2 border border-line rounded-sm p-8 text-center">
        <p className="font-cinzel text-xl text-gold mb-2">Thank you!</p>
        {/* TODO(Sharan): confirm response-time wording */}
        <p className="text-ivory/80 font-montserrat">
          We&apos;ll call you within one business day.
        </p>
      </div>
    );
  }

  return (
    <form
      action={(formData) => {
        track(trackEventFor[type]);
        startTransition(async () => {
          const result = await submitInquiry(null, formData);
          setState(result);
        });
      }}
      className="space-y-4"
    >
      <input type="hidden" name="type" value={type} />
      {/* Honeypot — hidden from real visitors, bots fill it in */}
      <input
        type="text"
        name="honeypot"
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px] opacity-0 h-0 w-0"
        aria-hidden="true"
      />

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className={labelClass} htmlFor="name">Name</label>
          <input id="name" name="name" required className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="phone">Phone</label>
          <input id="phone" name="phone" type="tel" required className={inputClass} />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required className={inputClass} />
      </div>

      {type === "event" && (
        <>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass} htmlFor="eventType">Event type</label>
              <input id="eventType" name="eventType" className={inputClass} placeholder="Wedding, birthday, corporate…" />
            </div>
            <div>
              <label className={labelClass} htmlFor="date">Date</label>
              <input id="date" name="date" type="date" className={inputClass} />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass} htmlFor="guestCount">Guest count</label>
              <input id="guestCount" name="guestCount" className={inputClass} />
            </div>
            <div>
              <label className={labelClass} htmlFor="space">Space</label>
              <select id="space" name="space" defaultValue={prefillSpace ?? "Not sure"} className={inputClass}>
                <option>Banquet Hall</option>
                <option>Restaurant</option>
                <option>Lounge</option>
                <option>Not sure</option>
              </select>
            </div>
          </div>
        </>
      )}

      {type === "catering" && (
        <>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass} htmlFor="date">Date</label>
              <input id="date" name="date" type="date" className={inputClass} />
            </div>
            <div>
              <label className={labelClass} htmlFor="guestCount">Guests</label>
              <input id="guestCount" name="guestCount" className={inputClass} />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass} htmlFor="fulfillment">Pickup or delivery</label>
              <select id="fulfillment" name="fulfillment" className={inputClass}>
                <option>Pickup</option>
                <option>Delivery & Setup</option>
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="address">Delivery address (if applicable)</label>
              <input id="address" name="address" className={inputClass} />
            </div>
          </div>
        </>
      )}

      {type === "reservation" && (
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className={labelClass} htmlFor="date">Date</label>
            <input id="date" name="date" type="date" required className={inputClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="time">Time</label>
            <input id="time" name="time" type="time" required className={inputClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="partySize">Party size</label>
            <input id="partySize" name="partySize" type="number" min={1} required className={inputClass} />
          </div>
        </div>
      )}

      <div>
        <label className={labelClass} htmlFor="message">
          {type === "reservation" ? "Notes (optional)" : "Message"}
        </label>
        <textarea id="message" name="message" rows={4} className={inputClass} />
      </div>

      {state?.success === false && (
        <p className="text-red-400 text-sm font-montserrat">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full md:w-auto px-8 py-3 bg-gold hover:bg-gold-bright disabled:opacity-60 text-ink font-montserrat font-bold text-xs uppercase tracking-[0.2em] rounded-full transition-all duration-300"
      >
        {isPending
          ? "Sending…"
          : type === "reservation"
            ? "Request Reservation"
            : type === "catering"
              ? "Get a Catering Quote"
              : type === "event"
                ? "Send Event Inquiry"
                : "Send Message"}
      </button>
      {type === "reservation" && (
        <p className="text-xs text-muted font-montserrat">We&apos;ll confirm by phone/text.</p>
      )}
    </form>
  );
}
