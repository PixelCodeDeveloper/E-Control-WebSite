import { CallToAction, Cards, PageHero, Screens, Section, Steps } from "@/components/ui";
import { meta } from "@/lib/meta";

export const metadata = meta("/coaching", "Software for coaching institutes", "Admissions, fees, reminders, academics, tests and attendance for coaching institutes.");

export default function Coaching() {
  return (
    <>
      <PageHero eyebrow="Coaching institutes" title="From first enquiry to final certificate" text="Admissions, fees, attendance, tests and results in one app, with a separate app for your students." />
      <Section>
        <Cards items={[
          ["Admissions", "Enquiries and follow-ups. Admission in three steps, with course, class, batch, fee plan, discount and first payment together."],
          ["Students", "Profile with photo and documents, attendance and test progress, branch transfer, renewal for a new term, and cancelling a mistaken renewal within 7 days."],
          ["Fees", "Fee plans and installments, receipts, overdue list, dues by class or course, discounts, write-offs, extra time to pay and collection reports."],
          ["Reminders", "Ready-written fee reminders that open in WhatsApp for your staff to send."],
          ["Academics", "Classes, subjects, batches, lab computers, timetable periods, homework, study material and notices."],
          ["Tests and results", "Tests and marks by class or batch, report cards, marksheets and certificates."],
          ["Attendance", "Daily attendance, student leave requests and gate devices."],
        ]} />
      </Section>
      <Section title="A normal day" tint>
        <Steps items={["Enquiry", "Admission with fee plan", "Attendance", "Fee collection and reminders", "Tests and marks", "Report card or certificate, then renewal"]} />
      </Section>
      <Section title="Screens">
        <Screens items={[
          { src: "admin-home", alt: "Institute dashboard" },
          { src: "leads", alt: "Enquiries and follow-ups" },
          { src: "member-fees", alt: "What a student sees: fees and receipts" },
        ]} />
      </Section>
      <CallToAction />
    </>
  );
}
