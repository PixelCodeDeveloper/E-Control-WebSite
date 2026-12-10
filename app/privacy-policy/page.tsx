import { Fill, PageHero } from "@/components/ui";
import { meta } from "@/lib/meta";
import { site } from "@/lib/site";

export const metadata = meta("/privacy-policy", "Privacy policy", "What information the E controls apps and website collect, why, and what control you have.");

export default function Privacy() {
  const company = <Fill value={site.company} label="company name" />;
  return (
    <>
      <PageHero title="Privacy policy" />
      <article className="legal wrap !max-w-3xl pb-16">
        <p>Last updated: <Fill value={site.policyDate} label="date of publishing" /></p>
        <p>This policy explains what information the E controls apps and website collect, why, and what control you have over it. It covers the E controls admin app, the E controls member app, this website, and the E controls server. E controls is provided by {company} (&quot;we&quot;, &quot;us&quot;).</p>
        <h2>Who decides what is collected</h2>
        <p>Businesses use E controls to run their work. Each business decides whose information to enter and keeps it in its own account. For that information the business is responsible, and we process it on the business&apos;s behalf. If you are a student, tenant, staff member or customer of a business, contact that business first; we will help them answer you.</p>
        <h2>Information we collect</h2>
        <ul>
          <li><strong>Account details:</strong> name, mobile number, email address if used, and a password stored only in hashed form.</li>
          <li><strong>Records a business keeps:</strong> name, mobile number, guardian name and number, date of birth, gender, address, course, class or room, admission and validity dates, identity documents the business uploads, and photos.</li>
          <li><strong>Attendance:</strong> entry and exit times from gate or attendance devices (card, fingerprint or face) and, where phone attendance is allowed, a photo and the phone&apos;s location at that moment.</li>
          <li><strong>Money records:</strong> fees, rent, payroll, sales, amounts due and paid, receipts. We do not collect card or bank account numbers.</li>
          <li><strong>Academic records:</strong> tests, marks, marksheets, certificates, homework and notices.</li>
          <li><strong>Technical information:</strong> sign-in times, app version and server logs.</li>
          <li><strong>Website enquiries:</strong> what you type into the contact form, used only to reply to you.</li>
        </ul>
        <h2>Device permissions</h2>
        <ul>
          <li><strong>Camera and photos:</strong> only when you choose to take or pick a photo.</li>
          <li><strong>Location:</strong> only when you set a branch&apos;s attendance location or mark attendance from the phone. No background tracking.</li>
          <li><strong>Files:</strong> only the files you pick.</li>
        </ul>
        <h2>How we use information</h2>
        <p>To provide the service, to sign you in (including one-time codes by SMS or email), to prepare the messages a business sets up such as reminders, and to keep the service secure. We do not sell personal information, do not use it for advertising, and the apps contain no advertising or third-party analytics.</p>
        <h2>Sharing</h2>
        <p>Information is shared only with the business whose account it belongs to and the staff it gives access to; with our service providers for hosting (Oracle Cloud), email and SMS delivery; and when the law requires it. When staff use &quot;send on WhatsApp&quot; or &quot;share&quot;, the message goes from their own phone under that app&apos;s terms.</p>
        <h2>Storage and security</h2>
        <p>Information is stored on servers hosted by Oracle Cloud and sent over encrypted connections (HTTPS). Each business&apos;s records are separated at the database level, and access inside a business is limited by role.</p>
        <h2>How long we keep it</h2>
        <p>Records stay while the business keeps its account or until it deletes them. Phone attendance photos are deleted after 30 days. When a business stops using E controls, its records are deleted on request, except what must be kept by law.</p>
        <h2>Your choices</h2>
        <p>You may ask to see, correct or delete your information. Ask the business that holds it, or write to us. To delete a sign-in account, write to us from the mobile number or email address of that account.</p>
        <h2>Children</h2>
        <p>Institutes may enter records of students under 18, with the knowledge of a parent or guardian. Students use the member app with their parent&apos;s or guardian&apos;s consent.</p>
        <h2>Changes and contact</h2>
        <p>We update the date above when this policy changes. Contact: {company}, <Fill value={site.email} label="email" />, <Fill value={site.phone} label="phone" />, <Fill value={site.address} label="address" />.</p>
      </article>
    </>
  );
}
