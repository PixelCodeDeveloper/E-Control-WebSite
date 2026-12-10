"use client";

import Link from "next/link";
import { useActionState } from "react";
import { sendEnquiry, type State } from "./actions";

const input = "mt-1 w-full rounded-xl border border-line bg-white px-4 py-3 focus:border-primary focus:outline-2 focus:outline-primary/30";

export default function ContactForm() {
  const [state, action, pending] = useActionState<State, FormData>(sendEnquiry, { ok: false, message: "" });
  if (state.ok) return <p role="status" className="h-fit rounded-2xl bg-member/10 p-6 font-semibold text-member">{state.message}</p>;
  const v = state.values ?? {};
  return (
    <form action={action} className="grid h-fit gap-4 sm:grid-cols-2">
      <label>Your name *<input name="name" required maxLength={80} autoComplete="name" defaultValue={v.name} className={input} /></label>
      <label>Business name *<input name="business" required maxLength={120} autoComplete="organization" defaultValue={v.business} className={input} /></label>
      <label>Business type *
        <select key={v.type} name="type" required defaultValue={v.type ?? ""} className={input}>
          <option value="" disabled>Select…</option>
          <option>Coaching institute</option>
          <option>PG or hostel</option>
          <option>Shop or small business</option>
          <option>Other</option>
        </select>
      </label>
      <label>Phone *<input name="phone" type="tel" required maxLength={20} autoComplete="tel" defaultValue={v.phone} className={input} /></label>
      <label className="sm:col-span-2">City *<input name="city" required maxLength={60} autoComplete="address-level2" defaultValue={v.city} className={input} /></label>
      <label className="sm:col-span-2">Message<textarea name="message" rows={4} maxLength={2000} defaultValue={v.message} className={input} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <p className="text-sm text-muted sm:col-span-2">We use these details only to reply to you. See our <Link href="/privacy-policy" className="underline">privacy policy</Link>.</p>
      {state.message && <p role="alert" className="text-red-700 sm:col-span-2">{state.message}</p>}
      <button type="submit" disabled={pending} className="btn bg-primary text-white disabled:opacity-60 sm:justify-self-start">{pending ? "Sending…" : "Book a demo"}</button>
    </form>
  );
}
