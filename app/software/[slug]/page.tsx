import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CallToAction, Cards, Faq, PageHero, Screens, Section, SoonBadge } from "@/components/ui";
import { meta } from "@/lib/meta";
import { href, products } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  return p ? meta(href(p), p.status === "soon" ? `${p.name} (coming soon)` : p.name, p.intro) : {};
}

export default async function Solution({ params }: Props) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const soon = p.status === "soon";
  const demo = `/demo?solution=${encodeURIComponent(p.name)}`;
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: p.faqs.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
  };
  return (
    <>
      <PageHero eyebrow={p.name} title={p.headline} text={p.intro} />
      <div className="wrap -mt-6 flex flex-wrap items-center gap-3">
        {soon && <SoonBadge />}
        <Link href={demo} className="btn bg-primary text-white">{soon ? "Register Interest" : "Request a Demo"}</Link>
        <Link href={`/contact?solution=${encodeURIComponent(p.name)}`} className="btn border border-line">Contact Sales</Link>
      </div>

      <Section title={soon ? "Planned features" : "Main features"}><Cards items={p.features} /></Section>

      {p.problems && (
        <Section title="Problems it solves" tint>
          <ul className="grid gap-4 md:grid-cols-3">{p.problems.map((x) => <li key={x} className="rounded-2xl border border-line bg-white p-5">{x}</li>)}</ul>
        </Section>
      )}
      {p.benefits && <Section title="Benefits for business owners"><Cards items={p.benefits} /></Section>}
      {p.screens && <Section title="Screens" tint><Screens items={p.screens} /></Section>}

      {!soon && (
        <Section title="Compatible hardware">
          <p className="max-w-2xl text-muted">Face, fingerprint and card devices can record attendance and control entry. We confirm compatibility for your device model before you buy.</p>
          <Link href="/hardware" className="mt-4 inline-block font-semibold text-primary">View hardware categories →</Link>
        </Section>
      )}

      <Section title="Frequently asked questions" tint><Faq items={p.faqs} /></Section>
      <CallToAction />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData).replace(/</g, "\\u003c") }} />
    </>
  );
}
