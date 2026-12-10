import { Fill, PageHero } from "@/components/ui";
import { meta } from "@/lib/meta";
import { site } from "@/lib/site";

export const metadata = meta("/delete-account", "Delete your account or data", "How to ask for your E controls account or data to be deleted.");

export default function DeleteAccount() {
  return (
    <>
      <PageHero title="Delete your E controls account or data" />
      <article className="legal wrap !max-w-3xl pb-16">
        <ol>
          <li>Write to <Fill value={site.email} label="email" /> from the email address of your account, or message <Fill value={site.phone} label="phone" /> from the mobile number of your account.</li>
          <li>Write &quot;Delete my account&quot;, your name and the business you belong to.</li>
          <li>We confirm your identity and reply within <Fill value={site.deletionDays} label="number" /> days.</li>
        </ol>
        <p>The sign-in account is deleted. Records that belong to a business (for example fee receipts) are handled with that business, and records the law requires are kept for that period only.</p>
      </article>
    </>
  );
}
