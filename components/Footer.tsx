import Link from "next/link";
import { Fill } from "./ui";
import { nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="wrap grid gap-8 py-12 text-sm sm:grid-cols-3">
        <div>
          <p className="text-base font-extrabold">E controls</p>
          <p className="mt-2 text-muted">Run admissions, fees, attendance and daily work from one app.</p>
          <p className="mt-3 text-muted"><Fill value={site.company} label="company name" /><br /><Fill value={site.address} label="address" /></p>
        </div>
        <div>
          <p className="font-bold">Explore</p>
          <ul className="mt-2 space-y-1.5">{nav.map((n) => <li key={n.href}><Link href={n.href} className="text-muted hover:text-primary">{n.label}</Link></li>)}</ul>
        </div>
        <div>
          <p className="font-bold">Contact and legal</p>
          <p className="mt-2 text-muted"><Fill value={site.email} label="email" /><br /><Fill value={site.phone} label="phone" /></p>
          <ul className="mt-3 space-y-1.5">
            <li><Link href="/privacy-policy" className="text-muted hover:text-primary">Privacy</Link></li>
            <li><Link href="/terms" className="text-muted hover:text-primary">Terms</Link></li>
            <li><Link href="/delete-account" className="text-muted hover:text-primary">Delete account</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
