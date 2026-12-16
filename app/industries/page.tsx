import { CallToAction, PageHero, ProductCards, Section } from "@/components/ui";
import { meta } from "@/lib/meta";
import { products } from "@/lib/products";

export const metadata = meta("/industries", "Industries we serve", "Solutions for institutes, PGs, shops, hospitals and workforces, with gym, school and library products planned.");

export default function Industries() {
  return (
    <>
      <PageHero eyebrow="Industries" title="Solutions Designed for Every Industry" text="One technology partner for different kinds of organisations. Products marked coming soon are not available yet." />
      <Section><ProductCards items={products} by="industry" /></Section>
      <CallToAction />
    </>
  );
}
