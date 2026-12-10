import { Fill, PageHero } from "@/components/ui";
import { meta } from "@/lib/meta";
import { site } from "@/lib/site";

export const metadata = meta("/terms", "Terms of use", "Terms of use for the E controls software and website.");

export default function Terms() {
  return (
    <>
      <PageHero title="Terms of use" />
      <article className="legal wrap !max-w-3xl pb-16">
        <ol>
          <li><strong>Service.</strong> E controls is software provided by <Fill value={site.company} label="company name" /> to businesses on a subscription.</li>
          <li><strong>Account.</strong> The business keeps its logins safe and is responsible for what its staff do with them.</li>
          <li><strong>Your data.</strong> The business owns the records it enters and confirms it has the right to enter them.</li>
          <li><strong>Payment.</strong> Fees are paid in advance for the chosen period. Access may stop after the period and a grace period if not renewed. Refunds: <Fill value={site.refundRule} label="your refund rule" />.</li>
          <li><strong>Acceptable use.</strong> No unlawful use, no attempts to break into the service or access another business&apos;s data.</li>
          <li><strong>Availability.</strong> We aim to keep the service running but do not promise it will never be interrupted.</li>
          <li><strong>Liability.</strong> To the extent the law allows, our liability is limited to the amount paid in the last <Fill value={site.liabilityMonths} label="number" /> months.</li>
          <li><strong>Ending.</strong> Either side may end the subscription; records can be exported or deleted on request.</li>
          <li><strong>Law.</strong> The law of India applies; courts at <Fill value={site.courtCity} label="city" />.</li>
        </ol>
      </article>
    </>
  );
}
