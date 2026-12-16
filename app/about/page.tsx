import { CallToAction, Cards, PageHero, Section } from "@/components/ui";
import { meta } from "@/lib/meta";

export const metadata = meta("/about", "About us", "E controls is a technology solutions company combining software, smart hardware and automation.");

export default function About() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Technology That Makes Management Smarter." />
      <Section>
        <div className="max-w-3xl space-y-4 text-lg text-muted">
          <p>We are a technology solutions company focused on simplifying business and institutional management through intelligent software and smart hardware integration.</p>
          <p>Our solutions help organisations manage employees, students, members, attendance, payroll and everyday administrative activities.</p>
          <p>By combining software development, compatible hardware and automation technologies, we aim to make business operations more efficient, organised and connected.</p>
        </div>
      </Section>
      <Section tint>
        <Cards columns="lg:grid-cols-2" items={[
          ["Our Mission", "To simplify management and empower organisations through accessible, intelligent and integrated technology solutions."],
          ["Our Vision", "To become a trusted technology partner for businesses and institutions by connecting software, hardware and automation into one seamless ecosystem."],
        ]} />
      </Section>
      <Section title="Three connected pillars">
        <Cards items={[["Software", "Management platforms for different industries."], ["Smart Hardware", "Biometric, card and access control devices."], ["Automation & Integration", "Devices and software working as one."]]} />
      </Section>
      <CallToAction />
    </>
  );
}
