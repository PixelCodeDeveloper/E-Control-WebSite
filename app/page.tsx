import Link from "next/link";
import { CallToAction, Cards, Flow, Phone, ProductCards, Section } from "@/components/ui";
import { meta } from "@/lib/meta";
import { hardwareCategories, href, products } from "@/lib/products";

const title = "E controls — Smart Business Management & Automation Solutions";
export const metadata = {
  ...meta("/", title, "Smart software, biometric and access control hardware, and automation for institutes, PGs, shops, hospitals and workforces."),
  title: { absolute: title },
};

const pillars = [
  ["Software Solutions", "Powerful management platforms designed for different industries.", "/software"],
  ["Smart Hardware", "Modern biometric, RFID and access control devices.", "/hardware"],
  ["Business Automation", "Integrated systems that simplify attendance, employee management and operational workflows.", "/integration"],
];

const featured = ["institute-management", "pg-management", "shop-management"].map((slug) => products.find((p) => p.slug === slug)!);

export default function Home() {
  return (
    <>
      <section className="overflow-hidden bg-navy text-white">
        <div className="wrap grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-accent">Manage Smarter. Automate Better. Grow Faster.</p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Smart Business Management &amp; Automation Solutions</h1>
            <p className="mt-6 max-w-xl text-lg text-slate-300">From managing employees, students and members to automating attendance, payroll and business operations, we provide intelligent software and smart hardware solutions that simplify everyday management.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/software" className="btn bg-primary text-white">Explore Our Solutions</Link>
              <Link href="/demo" className="btn border border-white/50 text-white">Request a Demo</Link>
            </div>
            <ul className="mt-10 flex flex-wrap items-center gap-2 text-sm" aria-label="How the ecosystem connects">
              {["Face · Fingerprint · Card", "Device bridge", "Management software", "Member app"].map((label, i) => (
                <li key={label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true" className="text-accent">→</span>}
                  <span className="rounded-full border border-accent/40 bg-white/5 px-3 py-1">{label}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 items-start gap-4">
            <Phone src="admin-home" alt="Admin app dashboard showing students, overdue fees and today's attendance" priority />
            <div className="mt-10"><Phone src="member-attendance" alt="Member app attendance calendar" priority /></div>
          </div>
        </div>
      </section>

      <Section title="Complete Technology Solutions for Modern Businesses">
        <p className="-mt-4 mb-8 max-w-3xl text-muted">We combine powerful management software with smart hardware to help businesses and institutions manage their people, processes and daily operations from one connected ecosystem.</p>
        <div className="grid gap-4 md:grid-cols-3">
          {pillars.map(([name, text, to]) => (
            <Link key={to} href={to} className="rounded-2xl border border-line border-t-4 border-t-accent p-6 transition hover:shadow-lg">
              <h3 className="text-lg font-bold text-navy">{name}</h3>
              <p className="mt-2 text-muted">{text}</p>
              <p className="mt-4 font-semibold text-primary">Learn more →</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Solutions Designed for Every Industry" tint>
        <ProductCards items={products} by="industry" />
      </Section>

      <Section title="Powerful Software. Simplified Management.">
        <div className="space-y-14">
          {featured.map((p) => (
            <article key={p.slug} className="grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
              <div>
                <h3 className="text-xl font-bold text-navy">{p.name}</h3>
                <p className="mt-2 text-muted">{p.intro}</p>
                <ul className="mt-4 list-disc space-y-1 pl-5 text-muted">{p.features.slice(0, 4).map(([name]) => <li key={name}>{name}</li>)}</ul>
                <Link href={href(p)} className="btn mt-6 bg-primary text-white">Learn More</Link>
              </div>
              {p.screens ? <Phone {...p.screens[0]} /> : (
                <ul className="grid gap-3">{p.features.slice(0, 4).map(([name, text]) => <li key={name} className="rounded-xl bg-surface p-4"><b className="text-navy">{name}</b><span className="block text-sm text-muted">{text}</span></li>)}</ul>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section title="Smart Hardware That Works With Your Software" tint>
        <p className="-mt-4 mb-8 max-w-3xl text-muted">Discover compatible smart devices that connect physical operations with intelligent software management.</p>
        <Cards columns="lg:grid-cols-4" items={hardwareCategories} />
        <Link href="/hardware" className="btn mt-8 bg-primary text-white">Explore Hardware</Link>
      </Section>

      <Section title="One Connected Ecosystem. Complete Control.">
        <Flow />
        <Link href="/integration" className="mt-6 inline-block font-semibold text-primary">How integration works →</Link>
      </Section>

      <Section title="Everything You Need to Manage Smarter" tint>
        <Cards columns="lg:grid-cols-4" items={[
          ["Integrated Software & Hardware", "Devices and records work as one system."],
          ["Industry-Specific Solutions", "Screens and workflows that match your kind of work."],
          ["Simplified Management", "People, payments and attendance in one place."],
          ["Automated Workflows", "Device attendance and gate rules reduce manual work."],
          ["Centralized Information", "All your branches under one account."],
          ["Technology-Driven Operations", "Admin and member apps for daily work."],
          ["Dedicated Customer Support", "Our team sets up your account and helps you get going."],
        ]} />
      </Section>

      <CallToAction />
    </>
  );
}
