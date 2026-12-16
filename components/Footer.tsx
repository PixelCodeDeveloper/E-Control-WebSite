import Image from "next/image";
import Link from "next/link";
import { Fill } from "./ui";
import { href, products } from "@/lib/products";
import { site } from "@/lib/site";

const quick = [
  ["/about", "About Us"], ["/features", "Features"], ["/integration", "Integration"],
  ["/pricing", "Pricing"], ["/demo", "Request a Demo"], ["/contact", "Contact"],
];
const legal = [["/privacy-policy", "Privacy Policy"], ["/terms", "Terms & Conditions"], ["/delete-account", "Delete account"]];

function Column({ title, links }: { title: string; links: string[][] }) {
  return (
    <div>
      <p className="font-bold text-white">{title}</p>
      <ul className="mt-3 space-y-2">{links.map(([to, label]) => <li key={label}><Link href={to} className="hover:text-white">{label}</Link></li>)}</ul>
    </div>
  );
}

export default function Footer() {
  const social = Object.entries(site.social).filter(([, url]) => url);
  return (
    <footer className="bg-navy text-sm text-slate-300">
      <div className="wrap grid gap-8 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <p className="flex items-center gap-2 text-base font-extrabold text-white">
            <span className="rounded-lg bg-white p-1"><Image src="/logo.png" alt="" width={28} height={28} /></span>E controls
          </p>
          <p className="mt-3">Smart Business Management &amp; Automation Solutions: software, smart hardware and integration.</p>
        </div>
        <Column title="Quick links" links={quick} />
        <Column title="Software" links={products.filter((p) => p.status === "available").map((p) => [href(p), p.name.replace(" Software", "")])} />
        <Column title="Industries & hardware" links={[["/industries", "All industries"], ["/hardware", "Smart hardware"], ["/hardware#categories", "Device categories"]]} />
        <div>
          <p className="font-bold text-white">Contact</p>
          <p className="mt-3 leading-7">
            <Fill value={site.company} label="company name" /><br />
            <Fill value={site.email} label="email" /><br />
            <Fill value={site.phone} label="phone" /><br />
            <Fill value={site.address} label="address" />
          </p>
          {social.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-3 capitalize">{social.map(([name, url]) => <li key={name}><a href={url} className="hover:text-white">{name}</a></li>)}</ul>
          )}
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-3 border-t border-white/10 py-5">
        <p>© {new Date().getFullYear()} {site.company || "E controls"}. All rights reserved.</p>
        <ul className="flex flex-wrap gap-4">{legal.map(([to, label]) => <li key={to}><Link href={to} className="hover:text-white">{label}</Link></li>)}</ul>
      </div>
    </footer>
  );
}
