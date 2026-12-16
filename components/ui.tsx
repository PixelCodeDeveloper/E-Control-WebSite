import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { href, type Product } from "@/lib/products";

// Shows the value, or a yellow [label] while it is still empty in lib/site.ts.
export function Fill({ value, label }: { value: string; label: string }) {
  return value ? <>{value}</> : <span className="rounded bg-amber-100 px-1 text-ink">[{label}]</span>;
}

// Phone frame around an app screenshot from public/screens.
export function Phone({ src, alt, priority }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="mx-auto w-full max-w-[260px] rounded-[2.25rem] border-[7px] border-ink bg-ink shadow-2xl shadow-primary/20">
      <div className="relative aspect-[412/892] overflow-hidden rounded-[1.8rem] bg-surface">
        <Image src={`/screens/${src}.png`} alt={alt} fill preload={priority} sizes="260px" className="object-cover object-top" />
      </div>
    </div>
  );
}

export function Screens({ items }: { items: { src: string; alt: string }[] }) {
  return (
    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((s) => (
        <figure key={s.src}>
          <Phone {...s} />
          <figcaption className="mt-4 text-center text-sm text-muted">{s.alt}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function PageHero({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <section className="bg-gradient-to-b from-surface to-white">
      <div className="wrap py-14 sm:py-20">
        {eyebrow && <p className="mb-3 text-sm font-bold uppercase tracking-widest text-primary">{eyebrow}</p>}
        <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-lg text-muted">{text}</p>}
      </div>
    </section>
  );
}

export function Section({ title, children, tint }: { title?: string; children: ReactNode; tint?: boolean }) {
  return (
    <section className={tint ? "bg-surface" : ""}>
      <div className="wrap py-14 sm:py-20">
        {title && <h2 className="mb-8 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>}
        {children}
      </div>
    </section>
  );
}

export function Cards({ items, columns = "lg:grid-cols-3" }: { items: [string, string][]; columns?: string }) {
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${columns}`}>
      {items.map(([title, text]) => (
        <li key={title} className="rounded-2xl border border-line bg-white p-6">
          <h3 className="font-bold text-navy">{title}</h3>
          <p className="mt-2 text-muted">{text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Steps({ items }: { items: string[] }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((step, i) => (
        <li key={step} className="flex gap-4 rounded-2xl border border-line bg-white p-5">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary font-bold text-white">{i + 1}</span>
          <span className="self-center">{step}</span>
        </li>
      ))}
    </ol>
  );
}

export function CallToAction({ title = "Ready to Transform the Way You Manage Your Business?", text = "Discover smarter ways to manage your operations with integrated software and hardware solutions." }: { title?: string; text?: string }) {
  return (
    <section className="wrap py-14">
      <div className="rounded-3xl bg-gradient-to-br from-navy to-primary px-6 py-14 text-center text-white">
        <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-slate-200">{text}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="btn bg-white text-navy">Talk to Our Team</Link>
          <Link href="/demo" className="btn border border-white/60 text-white">Request a Demo</Link>
        </div>
      </div>
    </section>
  );
}

export function SoonBadge() {
  return <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">Coming soon</span>;
}

// "A person is identified, the software updates" shown as a numbered flow.
export function Flow() {
  const steps = [
    ["Register", "A member or employee is added in the management system."],
    ["Identify", "A compatible biometric or card device recognises the person."],
    ["Capture", "Entry or exit is recorded by the device."],
    ["Synchronise", "Our device bridge brings the record into the software."],
    ["Manage", "You view attendance and related records in the app."],
  ];
  return (
    <ol className="grid gap-4 md:grid-cols-5">
      {steps.map(([title, text], i) => (
        <li key={title} className="relative rounded-2xl border border-line bg-white p-5">
          <span className="grid size-9 place-items-center rounded-full bg-navy font-bold text-accent">{i + 1}</span>
          <h3 className="mt-3 font-bold text-navy">{title}</h3>
          <p className="mt-1 text-sm text-muted">{text}</p>
          {i < steps.length - 1 && <span aria-hidden="true" className="absolute -right-3.5 top-8 z-10 hidden text-xl font-bold text-accent md:block">→</span>}
        </li>
      ))}
    </ol>
  );
}

export function Faq({ items }: { items: [string, string][] }) {
  return (
    <div className="max-w-3xl space-y-3">
      {items.map(([q, a]) => (
        <details key={q} className="rounded-2xl border border-line bg-white p-5">
          <summary className="cursor-pointer font-semibold text-navy">{q}</summary>
          <p className="mt-3 text-muted">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function ProductCards({ items, by = "name" }: { items: Product[]; by?: "name" | "industry" }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((p) => (
        <li key={p.slug}>
          <Link href={href(p)} className="flex h-full flex-col items-start rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-0.5 hover:border-primary hover:shadow-lg">
            <h3 className="text-lg font-bold text-navy">{p[by]}</h3>
            {p.status === "soon" && <span className="mt-2"><SoonBadge /></span>}
            <p className="mt-2 text-sm text-muted">{p.intro}</p>
            <span className="mt-auto pt-4 font-semibold text-primary">Learn more →</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
