import { CallToAction, Cards, PageHero, Screens, Section, Steps } from "@/components/ui";
import { meta } from "@/lib/meta";

export const metadata = meta("/pg", "PG and hostel management app", "Rooms and beds, tenants, monthly rent, electricity bills, visitors and complaints.");

export default function Pg() {
  return (
    <>
      <PageHero eyebrow="PGs and hostels" title="Every bed and every rent, in one place" text="Check tenants in, track rent and meter bills, and settle deposits at check-out." />
      <Section>
        <Cards items={[
          ["Rooms and beds", "Rooms and beds with occupancy."],
          ["Tenants", "Check-in, stay details, documents, check-out and deposit settlement."],
          ["Rent and bills", "Monthly rent, extra charges, and electricity meter bills split between people in a room."],
          ["Payments", "Payments, receipts, overdue rent and time given to pay."],
          ["Daily running", "Visitors, complaints, mess menu and notices."],
        ]} />
      </Section>
      <Section title="How it flows" tint>
        <Steps items={["Add rooms and beds", "Check in a tenant with deposit", "Raise monthly rent and meter bills", "Record payments", "Check out and settle the deposit"]} />
      </Section>
      <Section title="Screens">
        <Screens items={[
          { src: "pg-rooms", alt: "Rooms, beds and rent status" },
          { src: "pg-tenant", alt: "Tenant dues and payments" },
          { src: "profit-loss", alt: "Profit and loss" },
        ]} />
      </Section>
      <CallToAction />
    </>
  );
}
