"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/lib/site";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" onClick={close} className="flex items-center gap-2 text-lg font-extrabold">
          <Image src="/logo.png" alt="" width={36} height={36} />
          E controls
        </Link>
        <button type="button" className="rounded-lg border border-line px-3 py-1.5 font-semibold lg:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="menu" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-16 flex-col gap-1 border-b border-line bg-white p-4 lg:static lg:flex lg:flex-row lg:items-center lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0`}>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={close} aria-current={path === n.href ? "page" : undefined} className={`py-2 font-medium hover:text-primary lg:py-0 ${path === n.href ? "text-primary" : "text-muted"}`}>
              {n.label}
            </Link>
          ))}
          <Link href="/contact" onClick={close} className="btn bg-primary !py-2 text-white">Book a demo</Link>
        </nav>
      </div>
    </header>
  );
}
