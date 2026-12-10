import { CallToAction, Cards, PageHero, Screens, Section } from "@/components/ui";
import { meta } from "@/lib/meta";

export const metadata = meta("/features", "Features", "Branches, roles, attendance, payroll, accounts and a separate app for students, tenants and staff.");

export default function Features() {
  return (
    <>
      <PageHero eyebrow="Features" title="One app for the whole business" text="These features are common to coaching institutes, PGs and shops." />
      <Section>
        <Cards items={[
          ["Multiple branches", "All your branches under one account, with a branch switcher."],
          ["Roles and permissions", "Each staff member sees and does only what their role allows."],
          ["Dashboard", "Today's numbers at a glance. Every tile opens its page."],
          ["Staff and attendance", "Staff records, shifts, weekly offs, holidays, leave and advance requests. Attendance by gate device, QR or phone."],
          ["Payroll", "Salaries, advances and payslips."],
          ["Accounts and profit & loss", "Income and expense entries with categories."],
          ["Gate and attendance devices", "Works with supported biometric and card devices. Entry can stop when a person's time is over."],
          ["Activity log", "The owner can see who did what."],
          ["Import and export", "Bring in people from Excel or CSV, and export reports."],
          ["Safe records", "Payments are voided with a reason, never deleted."],
        ]} />
      </Section>

      <section className="bg-member/5">
        <div className="wrap py-14 sm:py-20">
          <h2 className="text-2xl font-bold text-member sm:text-3xl">The member app</h2>
          <p className="mt-3 text-muted">Students, PG tenants and staff members get their own app. Android first, iOS later.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ["Student", "Fees and receipts, attendance, classes and exams, lab marks, homework, notices, marksheets, certificates, documents, entry pass, leave request and profile."],
              ["PG tenant", "Rent and dues, receipts, visitors, complaints, mess menu, notices and gate log."],
              ["Staff", "Mark attendance (where the business allows phone attendance), leave and advance requests, and salary slips."],
            ].map(([who, what]) => (
              <div key={who} className="rounded-2xl border-t-4 border-member-light bg-white p-6">
                <h3 className="font-bold text-member">{who}</h3>
                <p className="mt-2 text-muted">{what}</p>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Screens items={[
              { src: "member-home", alt: "Student home" },
              { src: "member-fees", alt: "Fees and receipts" },
              { src: "member-attendance", alt: "Attendance calendar" },
            ]} />
          </div>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
