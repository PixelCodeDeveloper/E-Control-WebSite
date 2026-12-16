import { CallToAction, PageHero, ProductCards, Section } from "@/components/ui";
import { meta } from "@/lib/meta";
import { products } from "@/lib/products";

export const metadata = meta("/software", "Business management software solutions", "Institute, PG, shop, hospital staff and HR & payroll software, with gym, school and library products planned.");

export default function Software() {
  return (
    <>
      <PageHero eyebrow="Software Solutions" title="Management software for your kind of work" text="Each solution shares the same foundation: branches, roles, attendance, accounts and device integration." />
      <Section title="Available now"><ProductCards items={products.filter((p) => p.status === "available")} /></Section>
      <Section title="Planned" tint><ProductCards items={products.filter((p) => p.status === "soon")} /></Section>
      <CallToAction />
    </>
  );
}
