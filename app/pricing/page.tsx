import Link from "next/link";
import { PageHero, Section } from "@/components/ui";
import { meta } from "@/lib/meta";

export const metadata = meta("/pricing", "Pricing", "Contact us for a quote for E controls.");

export default function Pricing() {
  return (
    <>
      <PageHero eyebrow="Pricing" title="Contact us for a quote" text="Tell us about your business and we will suggest a plan and modules." />
      <Section>
        <div className="max-w-xl rounded-3xl border border-line p-8">
          <h2 className="text-xl font-bold">How the subscription works</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
            <li>The E controls team creates your account with your plan and modules.</li>
            <li>You pay the subscription to E controls, and our team renews it.</li>
            <li>The owner is reminded in the app before it ends.</li>
          </ul>
          <Link href="/contact" className="btn mt-7 bg-primary text-white">Ask for a quote</Link>
        </div>
      </Section>
    </>
  );
}
