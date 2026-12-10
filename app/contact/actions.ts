"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";

export type State = { ok: boolean; message: string; values?: Record<string, string> };

const limits = { name: 80, business: 120, type: 40, phone: 20, city: 60, message: 2000 };
// In-memory rate limit: enough for one server; resets on restart.
const hits = new Map<string, number[]>();
const thanks = { ok: true, message: "Thank you. We will contact you soon." };

export async function sendEnquiry(_: State, form: FormData): Promise<State> {
  const v: Record<string, string> = {};
  for (const [key, max] of Object.entries(limits)) v[key] = String(form.get(key) ?? "").trim().slice(0, max);
  const fail = (message: string): State => ({ ok: false, message, values: v });

  // Honeypot: people never see this field, bots fill it.
  if (form.get("website")) return thanks;

  if (!v.name || !v.business || !v.type || !v.city) return fail("Please fill in all required fields.");
  if (!/^[+\d][\d\s-]{7,}$/.test(v.phone)) return fail("Please enter a valid phone number.");

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return fail("Too many requests. Please try again later.");
  hits.set(ip, [...recent, now]);

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, CONTACT_TO } = process.env;
  const notSent = "We could not send your request. Please contact us by phone or email.";
  if (!SMTP_HOST || !CONTACT_TO) {
    console.error("Contact form: SMTP_HOST or CONTACT_TO is not set.");
    return fail(notSent);
  }
  try {
    const port = Number(SMTP_PORT || 587);
    await nodemailer
      .createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined })
      .sendMail({
        from: SMTP_FROM || SMTP_USER,
        to: CONTACT_TO,
        subject: `Demo request: ${v.business.replace(/\s+/g, " ")}`,
        text: `Name: ${v.name}\nBusiness: ${v.business}\nType: ${v.type}\nPhone: ${v.phone}\nCity: ${v.city}\n\n${v.message}`,
      });
  } catch (error) {
    console.error("Contact form: sending failed", error);
    return fail(notSent);
  }
  return thanks;
}
