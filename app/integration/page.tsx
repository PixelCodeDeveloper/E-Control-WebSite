import { CallToAction, Cards, Flow, PageHero, Section } from "@/components/ui";
import { meta } from "@/lib/meta";

export const metadata = meta("/integration", "Software and hardware integration", "How biometric and access control devices work together with E controls management software.");

export default function Integration() {
  return (
    <>
      <PageHero eyebrow="Integration" title="One Connected Ecosystem. Complete Control." text="Compatible devices record who came in. The software keeps the records and applies your rules." />
      <Section title="How it works"><Flow /></Section>
      <Section title="What you can do" tint>
        <Cards items={[
          ["Attendance from devices", "Entry and exit times reach your records without typing them again."],
          ["Gate rules", "On supported devices, entry can stop when fees or rent are overdue, with grace days and extra time to pay."],
          ["QR gate pass", "Members can show a personal QR code from their app."],
          ["Gate control", "Open once, keep open or close the gate from the app on supported units."],
          ["Device roster", "See which units you have and who is on them."],
          ["Private device bridge", "Devices talk to a separate service, not to the main system directly."],
        ]} />
      </Section>
      <Section title="Before you buy">
        <p className="max-w-3xl text-muted">Features differ between device models. We confirm what works with your model before installation.</p>
      </Section>
      <CallToAction />
    </>
  );
}
