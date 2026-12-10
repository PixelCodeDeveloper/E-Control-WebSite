import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

// Shows the value, or a yellow [label] while it is still empty in lib/site.ts.
export function Fill({ value, label }: { value: string; label: string }) {
  return value ? <>{value}</> : <span className="rounded bg-amber-100 px-1">[{label}]</span>;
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
        {eyebrow && <p className="mb-3 text-sm font-bold uppercase tracking-widest text-secondary">{eyebrow}</p>}
        <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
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
          <h3 className="font-bold text-primary">{title}</h3>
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

export function CallToAction() {
  return (
    <section className="wrap py-14">
      <div className="rounded-3xl bg-gradient-to-br from-primary to-secondary px-6 py-14 text-center text-white">
        <h2 className="text-2xl font-bold sm:text-3xl">See E controls with your own business in mind.</h2>
        <Link href="/contact" className="btn mt-7 bg-white text-primary">Book a demo</Link>
      </div>
    </section>
  );
}
