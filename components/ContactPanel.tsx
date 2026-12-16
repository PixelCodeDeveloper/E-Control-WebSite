import { Fill } from "./ui";
import { site } from "@/lib/site";

export default function ContactPanel() {
  return (
    <aside className="h-fit rounded-2xl bg-surface p-6">
      <h2 className="font-bold text-navy">Reach us directly</h2>
      <dl className="mt-3 space-y-3 text-muted">
        <div><dt className="font-semibold text-ink">WhatsApp</dt><dd>{site.whatsapp ? <a href={`https://wa.me/${site.whatsapp}`} className="text-primary">Chat on WhatsApp</a> : <Fill value="" label="WhatsApp number" />}</dd></div>
        <div><dt className="font-semibold text-ink">Phone</dt><dd>{site.phone ? <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-primary">{site.phone}</a> : <Fill value="" label="phone" />}</dd></div>
        <div><dt className="font-semibold text-ink">Email</dt><dd>{site.email ? <a href={`mailto:${site.email}`} className="text-primary">{site.email}</a> : <Fill value="" label="email" />}</dd></div>
        <div><dt className="font-semibold text-ink">Address</dt><dd><Fill value={site.address} label="address" /></dd></div>
      </dl>
    </aside>
  );
}
