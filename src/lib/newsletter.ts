"use server";

import { Resend } from "resend";
import { z } from "zod";
import { site } from "@/config/site";

const resend = new Resend(process.env.RESEND_API_KEY);

const schema = z.object({
  email: z.string().email(),
  phone: z.string().max(30).optional(),
  honeypot: z.string().max(0).optional(),
});

export type NewsletterResult = { success: true } | { success: false; error: string };

export async function subscribeNewsletter(
  prevState: NewsletterResult | null,
  formData: FormData
): Promise<NewsletterResult> {
  const parsed = schema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { success: false, error: "Enter a valid email address." };
  }
  const { email, phone } = parsed.data;
  const audienceId = process.env.RESEND_AUDIENCE_ID;

  try {
    if (audienceId) {
      await resend.contacts.create({ email, audienceId, unsubscribed: false });
    } else {
      await resend.emails.send({
        from: process.env.RESEND_FROM || "Pure Indian Cuisine <onboarding@resend.dev>",
        to: site.email,
        subject: "New newsletter signup",
        text: `Email: ${email}${phone ? `\nPhone: ${phone}` : ""}`,
      });
    }
    return { success: true };
  } catch {
    return { success: false, error: "Something went wrong — please try again." };
  }
}
