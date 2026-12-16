import ContactPanel from "@/components/ContactPanel";
import EnquiryForm from "@/components/EnquiryForm";
import { PageHero, Section } from "@/components/ui";
import { meta } from "@/lib/meta";

export const metadata = meta("/contact", "Contact us", "Talk to our team about software, smart hardware and automation.");

export default async function Contact({ searchParams }: { searchParams: Promise<{ solution?: string; about?: string }> }) {
  const { solution, about } = await searchParams;
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to Our Team" text="Tell us what you want to manage or automate." />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
          <EnquiryForm kind="contact" solution={String(solution ?? "")} about={String(about ?? "").slice(0, 100)} />
          <ContactPanel />
        </div>
      </Section>
    </>
  );
}
