import ContactForm from "./ContactForm";
import { Fill, PageHero, Section } from "@/components/ui";
import { meta } from "@/lib/meta";
import { site } from "@/lib/site";

export const metadata = meta("/contact", "Contact and demo request", "Book a demo of E controls for your coaching institute, PG or shop.");

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Book a demo" text="Tell us about your business and we will get in touch." />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
          <ContactForm />
          <aside className="h-fit rounded-2xl bg-surface p-6">
            <h2 className="font-bold">Reach us directly</h2>
            <p className="mt-3 leading-8 text-muted">
              <Fill value={site.email} label="email" /><br />
              <Fill value={site.phone} label="phone" /><br />
              <Fill value={site.address} label="address" />
            </p>
          </aside>
        </div>
      </Section>
    </>
  );
}
