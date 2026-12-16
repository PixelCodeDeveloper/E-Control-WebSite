import Image from "next/image";
import Link from "next/link";
import { CallToAction, PageHero, Section } from "@/components/ui";
import { meta } from "@/lib/meta";
import { devices, hardwareCategories } from "@/lib/products";

export const metadata = meta("/hardware", "Biometric, RFID and access control hardware", "Fingerprint, face recognition, card and access control devices that work with E controls software.");

const enquire = (name: string) => `/contact?solution=Smart%20hardware&about=${encodeURIComponent(name)}`;

export default function Hardware() {
  return (
    <>
      <PageHero eyebrow="Smart Hardware" title="Smart Hardware That Works With Your Software" text="Compatible devices connect what happens at your door with the records in your software." />
      {devices.length > 0 && (
        <Section title="Products">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {devices.map((d) => (
              <li key={d.name} className="flex flex-col overflow-hidden rounded-2xl border border-line">
                <div className="relative aspect-square bg-surface"><Image src={d.image} alt={d.name} fill sizes="(min-width: 1024px) 360px, 100vw" className="object-contain p-4" /></div>
                <div className="flex flex-1 flex-col items-start p-6">
                  <p className="text-xs font-bold uppercase tracking-wide text-primary">{d.category}</p>
                  <h3 className="mt-1 text-lg font-bold text-navy">{d.name}</h3>
                  <p className="mt-2 text-muted">{d.overview}</p>
                  <ul className="mt-3 list-disc pl-5 text-sm text-muted">{d.specs.map((s) => <li key={s}>{s}</li>)}</ul>
                  <p className="mt-3 text-sm"><b>Software integration:</b> {d.compatibility}</p>
                  <Link href={enquire(d.name)} className="btn mt-auto bg-primary text-white">Product Enquiry</Link>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      )}
      <div id="categories" className="scroll-mt-20">
        <Section title="Device categories" tint>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {hardwareCategories.map(([name, text]) => (
              <li key={name} className="flex flex-col items-start rounded-2xl border border-line bg-white p-6">
                <h3 className="font-bold text-navy">{name}</h3>
                <p className="mt-2 text-sm text-muted">{text}</p>
                <Link href={enquire(name)} className="mt-auto pt-4 font-semibold text-primary">Enquire →</Link>
              </li>
            ))}
          </ul>
        </Section>
      </div>
      <Section title="Compatibility">
        <p className="max-w-3xl text-muted">Our software connects to supported devices, including eSSL (ADMS) units and A3 face units, through a separate device bridge. Not every device or feature works with every model, so we confirm compatibility for your model before you buy.</p>
      </Section>
      <CallToAction title="Looking for a device?" text="Tell us what you want to control and we will suggest a compatible option." />
    </>
  );
}
