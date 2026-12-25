import Link from "next/link";
import Image from "next/image";
import { SiteHeader } from "@/components/layout/header/site-header";
import { Footer } from "@/components/ui/footer-section";
import { WhatsAppCTA } from "@/components/ui/whatsapp-cta";
import GLFAQ from "@/components/features/landing/GLFAQ";
import type { VisibleFaq } from "@/lib/seo/schema";

type OfferPageProps = {
  title: string;
  intro: string;
  art?: { src: string; alt: string };
  items: readonly string[];
  steps: readonly { title: string; text: string }[];
  related: readonly { href: string; label: string }[];
  faqs: readonly VisibleFaq[];
  message: string;
  children?: React.ReactNode;
};

export function OfferPage({ title, intro, art, items, steps, related, faqs, message, children }: OfferPageProps) {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <SiteHeader />
      <section className="bg-slate-950 px-6 pb-16 pt-36 text-white lg:pb-24 lg:pt-44">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className={art ? undefined : "lg:col-span-2"}>
            <p className="font-semibold text-sky-300">Shaibya Solutions · Nagpur</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">{title}</h1>
            <p className="mb-8 mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{intro}</p>
            <WhatsAppCTA text="Book a free 15-minute call" message={message} className="bg-sky-700" />
          </div>
          {art && <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-700">
            <Image src={art.src} alt={art.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" priority className="object-cover" />
          </div>}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-bold">What we can include</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {items.map((item) => <li key={item} className="rounded-xl border border-slate-200 bg-slate-50 p-4">{item}</li>)}
        </ul>
      </section>
      <section className="bg-slate-100 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold">How it works</h2>
          <ol className="mt-6 grid gap-5 md:grid-cols-3">
            {steps.map(({ title, text }) => <li key={title} className="rounded-2xl bg-white p-5"><h3 className="text-xl font-bold">{title}</h3><p className="mt-2 text-slate-600">{text}</p></li>)}
          </ol>
        </div>
      </section>
      {children}
      <section className="mx-auto max-w-6xl px-6 pt-10">
        <h2 className="text-xl font-bold">Related services</h2>
        <ul className="mt-2 flex flex-wrap gap-x-6">
          {related.map(({ href, label }) => <li key={href}><Link className="inline-flex min-h-11 items-center font-semibold text-sky-800 underline" href={href}>{label}</Link></li>)}
        </ul>
      </section>
      <GLFAQ faqs={faqs} />
      <section className="bg-slate-100 px-6 py-12 text-center">
        <h2 className="mb-5 text-3xl font-bold">Talk through your current setup</h2>
        <WhatsAppCTA text="Continue on WhatsApp" message={message} />
      </section>
      <Footer />
    </main>
  );
}
