import ContactPanel from "@/components/ContactPanel";
import EnquiryForm from "@/components/EnquiryForm";
import { PageHero, Section } from "@/components/ui";
import { meta } from "@/lib/meta";

export const metadata = meta("/demo", "Request a demo", "Book a demonstration of E controls software for your organisation.");

export default async function Demo({ searchParams }: { searchParams: Promise<{ solution?: string; about?: string }> }) {
  const { solution, about } = await searchParams;
  return (
    <>
      <PageHero eyebrow="Demo" title="Request a Demo" text="Choose your industry and the software you want to see." />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
          <EnquiryForm kind="demo" solution={String(solution ?? "")} about={String(about ?? "").slice(0, 100)} />
          <ContactPanel />
        </div>
      </Section>
    </>
  );
}
