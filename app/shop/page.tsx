import { CallToAction, Cards, PageHero, Section, Steps } from "@/components/ui";
import { meta } from "@/lib/meta";

export const metadata = meta("/shop", "App for shops and small businesses", "Daily sales and bills, stock, customer credit, cash book, staff and accounts.");

export default function Shop() {
  return (
    <>
      <PageHero eyebrow="Shops and small businesses" title="Know your sales, stock and credit" text="Record the day's sales, watch low stock and see who owes you." />
      <Section>
        <Cards items={[
          ["Sales and bills", "Record daily sales and bills."],
          ["Stock", "Keep stock with a low-stock view."],
          ["Customer credit", "See who owes what, and record payments received."],
          ["Cash book", "Keep track of cash in and out."],
          ["Staff and payroll", "Staff records, attendance, salaries, advances and payslips."],
          ["Accounts", "Income and expense entries with categories, and profit & loss."],
        ]} />
      </Section>
      <Section title="How it flows" tint>
        <Steps items={["Add items and stock", "Record sales, cash or credit", "Receive credit payments", "Check the cash book and profit & loss"]} />
      </Section>
      <CallToAction />
    </>
  );
}
