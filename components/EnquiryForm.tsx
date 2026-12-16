"use client";

import Link from "next/link";
import { useActionState } from "react";
import { sendEnquiry, type State } from "@/lib/enquiry";
import { industryNames, solutionNames } from "@/lib/products";

const input = "mt-1 w-full rounded-xl border border-line bg-white px-4 py-3 focus:border-primary focus:outline-2 focus:outline-primary/30";

export default function EnquiryForm({ kind, solution = "", about = "" }: { kind: "demo" | "contact"; solution?: string; about?: string }) {
  const [state, action, pending] = useActionState<State, FormData>(sendEnquiry, { ok: false, message: "" });
  if (state.ok) return <p role="status" className="h-fit rounded-2xl bg-member/10 p-6 font-semibold text-member">{state.message}</p>;
  const v = state.values ?? { solution: solutionNames.includes(solution) ? solution : "", message: about ? `Enquiry about: ${about}` : "" };
  const options = (list: string[]) => <><option value="" disabled>Select…</option>{list.map((x) => <option key={x}>{x}</option>)}</>;
  return (
    <form action={action} className="grid h-fit gap-4 sm:grid-cols-2">
      <input type="hidden" name="kind" value={kind} />
      <label>Full name *<input name="name" required maxLength={80} autoComplete="name" defaultValue={v.name} className={input} /></label>
      <label>Business / organisation *<input name="business" required maxLength={120} autoComplete="organization" defaultValue={v.business} className={input} /></label>
      <label>Phone number *<input name="phone" type="tel" required maxLength={20} autoComplete="tel" defaultValue={v.phone} className={input} /></label>
      <label>Email address *<input name="email" type="email" required maxLength={120} autoComplete="email" defaultValue={v.email} className={input} /></label>
      <label>Industry *<select key={v.industry} name="industry" required defaultValue={v.industry ?? ""} className={input}>{options(industryNames)}</select></label>
      <label>Interested solution *<select key={v.solution} name="solution" required defaultValue={v.solution ?? ""} className={input}>{options(solutionNames)}</select></label>
      <label className="sm:col-span-2">Message<textarea name="message" rows={4} maxLength={2000} defaultValue={v.message} className={input} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <p className="text-sm text-muted sm:col-span-2">We use these details only to reply to you. See our <Link href="/privacy-policy" className="underline">privacy policy</Link>.</p>
      {state.message && <p role="alert" className="text-red-700 sm:col-span-2">{state.message}</p>}
      <button type="submit" disabled={pending} className="btn bg-primary text-white disabled:opacity-60 sm:justify-self-start">{pending ? "Sending…" : kind === "demo" ? "Request a Demo" : "Send message"}</button>
    </form>
  );
}
