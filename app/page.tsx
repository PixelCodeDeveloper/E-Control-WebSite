import Link from "next/link";
import { CallToAction, Cards, Phone, Screens, Section, Steps } from "@/components/ui";
import { meta } from "@/lib/meta";
import { businesses, site } from "@/lib/site";

const title = "E controls — Run your institute, PG or shop from one app";
export const metadata = {
  ...meta("/", title, "Admissions, fees, rent, attendance, staff and accounts, with a separate app for your students and tenants."),
  title: { absolute: title },
};

function Store({ url, name }: { url: string; name: string }) {
  const cls = "rounded-full border border-line bg-white px-3 py-1";
  return url ? <a href={url} className={cls}>Get it on {name}</a> : <span className={cls}>{name}: Coming soon</span>;
}

export default function Home() {
  return (
    <>
      <section className="bg-gradient-to-b from-surface to-white">
        <div className="wrap grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">Run your institute, PG or shop from one app</h1>
            <p className="mt-6 max-w-xl text-lg text-muted">Admissions, fees, rent, attendance, staff and accounts, with a separate app for your students and tenants.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn bg-primary text-white">Book a demo</Link>
              <Link href="/features" className="btn border border-line bg-white">See features</Link>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 text-sm text-muted">
              <Store url={site.playStoreUrl} name="Google Play" />
              <Store url={site.appStoreUrl} name="App Store" />
            </div>
          </div>
          <Phone src="admin-home" alt="Admin app dashboard showing students, overdue fees and today's attendance" priority />
        </div>
      </section>

      <Section title="Who it is for">
        <div className="grid gap-4 md:grid-cols-3">
          {businesses.map((b) => (
            <Link key={b.href} href={b.href} className="rounded-2xl border border-line p-6 transition hover:border-primary hover:shadow-lg">
              <h3 className="text-lg font-bold">{b.title}</h3>
              <p className="mt-2 text-muted">{b.text}</p>
              <p className="mt-4 font-semibold text-primary">Learn more →</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Why E controls" tint>
        <Cards columns="lg:grid-cols-4" items={[
          ["Know who has paid.", "Dues, receipts and reminders in one place."],
          ["Know who came in.", "Attendance from gate devices or phone."],
          ["Give each person their own app.", "Fees, marks, notices and requests without phone calls."],
          ["Stay in control.", "Branches, staff roles and a record of every action."],
        ]} />
      </Section>

      <Section title="See it in action">
        <Screens items={[
          { src: "leads", alt: "Enquiries and follow-ups" },
          { src: "pg-rooms", alt: "PG rooms and beds" },
          { src: "member-home", alt: "Member app home for a student" },
        ]} />
      </Section>

      <Section title="How it works" tint>
        <Steps items={["We set up your account.", "You add your courses, rooms or items, and import your people.", "Your team and members start using the apps."]} />
      </Section>

      <CallToAction />
    </>
  );
}
