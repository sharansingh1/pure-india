"use server";

import { Resend } from "resend";
import { z } from "zod";
import { headers } from "next/headers";
import { site } from "@/config/site";

const resend = new Resend(process.env.RESEND_API_KEY);

// Verified domain sender once Resend domain is set up.
// TODO(Sharan): verify domain in Resend, then set RESEND_FROM to hello@pureindiacuisine.com.
const FROM_ADDRESS = process.env.RESEND_FROM || "Pure Indian Cuisine <onboarding@resend.dev>";

const baseSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
  phone: z.string().min(7, "Phone is required").max(30),
  email: z.string().email("A valid email is required"),
  message: z.string().max(2000).optional(),
  honeypot: z.string().max(0, "Spam detected").optional(),
});

const eventSchema = baseSchema.extend({
  type: z.literal("event"),
  eventType: z.string().max(100).optional(),
  date: z.string().max(40).optional(),
  guestCount: z.string().max(20).optional(),
  space: z.enum(["Banquet Hall", "Restaurant", "Lounge", "Not sure"]).optional(),
});

const cateringSchema = baseSchema.extend({
  type: z.literal("catering"),
  date: z.string().max(40).optional(),
  guestCount: z.string().max(20).optional(),
  fulfillment: z.enum(["Pickup", "Delivery & Setup"]).optional(),
  address: z.string().max(300).optional(),
});

const reservationSchema = baseSchema.extend({
  type: z.literal("reservation"),
  date: z.string().max(40).optional(),
  time: z.string().max(20).optional(),
  partySize: z.string().max(10).optional(),
});

const contactSchema = baseSchema.extend({
  type: z.literal("contact"),
});

const inquirySchema = z.discriminatedUnion("type", [
  eventSchema,
  cateringSchema,
  reservationSchema,
  contactSchema,
]);

export type InquiryResult = { success: true } | { success: false; error: string };

// Simple in-memory rate limit — resets on cold start, sufficient to deter
// basic abuse without adding an external store.
const submissionsByIp = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (submissionsByIp.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  submissionsByIp.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function subjectFor(type: string, name: string): string {
  const labels: Record<string, string> = {
    event: "Event Inquiry",
    catering: "Catering Inquiry",
    reservation: "Reservation Request",
    contact: "Contact Form",
  };
  return `[${labels[type] ?? "Inquiry"}] ${name}`;
}

export async function submitInquiry(
  prevState: InquiryResult | null,
  formData: FormData
): Promise<InquiryResult> {
  const raw = Object.fromEntries(formData.entries());
  const parsed = inquirySchema.safeParse(raw);

  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message || "Please check the form and try again." };
  }

  const ip = headers().get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return { success: false, error: "Too many submissions — please try again later or call us directly." };
  }

  const data = parsed.data;
  const lines = Object.entries(data)
    .filter(([key]) => key !== "honeypot")
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");

  try {
    const result = await resend.emails.send({
      from: FROM_ADDRESS,
      to: site.email,
      subject: subjectFor(data.type, data.name),
      replyTo: data.email,
      text: lines,
    });

    if (result.error) {
      return { success: false, error: result.error.message };
    }
    return { success: true };
  } catch {
    return { success: false, error: "Failed to send — please call us directly." };
  }
}
