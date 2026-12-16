"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { href, products } from "@/lib/products";

const software = products.map((p) => ({ href: href(p), label: p.name, soon: p.status === "soon" }));
const industries = products.map((p) => ({ href: href(p), label: p.industry, soon: p.status === "soon" }));

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/software", label: "Software Solutions", items: software },
  { href: "/industries", label: "Industries", items: industries },
  { href: "/hardware", label: "Hardware" },
  { href: "/integration", label: "Integration" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false); // mobile menu
  const [sub, setSub] = useState(""); // open dropdown
  const close = () => { setOpen(false); setSub(""); };
  const tone = (active: boolean) => `py-2 font-medium hover:text-primary ${active ? "text-primary" : "text-muted"}`;
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur" onKeyDown={(e) => { if (e.key === "Escape") close(); }}>
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" onClick={close} className="flex items-center gap-2 text-lg font-extrabold text-navy">
          <Image src="/logo.png" alt="" width={36} height={36} />
          E controls
        </Link>
        <button type="button" className="rounded-lg border border-line px-4 py-2 font-semibold xl:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="menu" aria-label="Main" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-16 max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto border-b border-line bg-white p-4 xl:static xl:flex xl:max-h-none xl:flex-row xl:items-center xl:gap-6 xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0`}>
          {links.map((l) =>
            l.items ? (
              <div key={l.href} className="relative" onMouseLeave={() => setSub("")} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setSub(""); }}>
                <button type="button" aria-expanded={sub === l.href} className={`${tone(path.startsWith(l.href))} flex w-full items-center justify-between gap-1`} onClick={() => setSub(sub === l.href ? "" : l.href)}>
                  {l.label} <span aria-hidden="true" className="text-xs">▾</span>
                </button>
                {sub === l.href && (
                  <ul className="rounded-xl bg-surface p-2 xl:absolute xl:left-0 xl:top-full xl:w-80 xl:border xl:border-line xl:bg-white xl:shadow-xl">
                    <li><Link href={l.href} onClick={close} className="block rounded-lg px-3 py-2 font-semibold text-primary hover:bg-surface">All {l.label.toLowerCase()}</Link></li>
                    {l.items.map((i) => (
                      <li key={i.label}>
                        <Link href={i.href} onClick={close} className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm hover:bg-surface">
                          {i.label}{i.soon && <span className="shrink-0 rounded-full bg-amber-100 px-2 text-xs text-amber-900">Soon</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : (
              <Link key={l.href} href={l.href} onClick={close} aria-current={path === l.href ? "page" : undefined} className={tone(path === l.href)}>{l.label}</Link>
            ),
          )}
          <Link href="/demo" onClick={close} className="btn bg-primary !py-2 text-white">Request a Demo</Link>
        </nav>
      </div>
    </header>
  );
}
