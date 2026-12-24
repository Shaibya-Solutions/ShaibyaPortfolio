import { metadataFor } from "@/lib/seo/metadata";
import { pageGraph } from "@/lib/seo/schema";
import JsonLd from "@/components/seo/JsonLd";
import GLHero from "@/components/features/landing/GLHero";
import GLFAQ from "@/components/features/landing/GLFAQ";
import GymWorkflowExample from "@/components/features/landing/GymWorkflowExample";
import { SiteHeader } from "@/components/layout/header/site-header";
import { Footer } from "@/components/ui/footer-section";
import { WhatsAppCTA } from "@/components/ui/whatsapp-cta";
import { generalFaqs } from "@/data/seo/faqs";
import Link from "next/link";

export const revalidate = 60;

export const metadata = metadataFor("/");

const offers = [
  { title: "Social Media Management", href: "/services/digital-marketing", body: "Plan reels, carousels and stories, then route incoming enquiries to the right person." },
  { title: "Gym Management Software", href: "/industry/fitness", body: "Keep membership plans, renewals, attendance and dues in one workflow." },
  { title: "Real Estate CRM & Lead Automation", href: "/industry/real-estate", body: "Assign property enquiries, schedule follow-ups and track site visits." },
  { title: "Websites & AI Automation", href: "/services/software-solutions", body: "Build a website that feeds your CRM and automate the repetitive work behind it." },
];

export default function HomePage() {

  return (
    <main className="bg-white text-slate-900 min-h-screen flex flex-col">
      <JsonLd data={pageGraph("/", { faqs: generalFaqs })} />
      <SiteHeader />

      {/* 1. HERO */}
      <GLHero />

      <section className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-12 lg:py-24">
        <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">What we can build and run for you</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {offers.map((offer) => (
            <Link key={offer.href} href={offer.href} className="group rounded-2xl border border-slate-200 p-6 hover:border-sky-700 focus-visible:outline-2 focus-visible:outline-sky-700">
              <h3 className="text-xl font-bold">{offer.title}</h3>
              <p className="mt-3 leading-relaxed text-slate-600">{offer.body}</p>
              <span className="mt-5 inline-block font-semibold text-sky-800 group-hover:underline">Explore service →</span>
            </Link>
          ))}
        </div>
      </section>

      <GymWorkflowExample />

      <section id="industries" className="scroll-mt-24 bg-slate-100 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">What changes for your team</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl bg-white p-6">
              <h3 className="text-2xl font-bold">Gyms and fitness studios</h3>
              <p className="mt-3 text-slate-600">When trial enquiries sit in DMs and renewals live in a register, follow-ups depend on memory. Give your front desk one view of trials, dues and upcoming renewals.</p>
              <Link href="/industry/fitness" className="mt-3 inline-flex min-h-11 items-center font-semibold text-sky-800 underline">Explore the gym workflow</Link>
            </article>
            <article className="rounded-2xl bg-white p-6">
              <h3 className="text-2xl font-bold">Property teams</h3>
              <p className="mt-3 text-slate-600">When several agents share an inbox, it’s hard to tell who replied. Assign an owner to each lead, schedule the next follow-up and record the site visit.</p>
              <Link href="/industry/real-estate" className="mt-3 inline-flex min-h-11 items-center font-semibold text-sky-800 underline">Explore the property workflow</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 px-6 py-16 text-white [&_h2]:text-white [&_h3]:text-white lg:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">How we work with you</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            <li><h3 className="text-xl font-bold">15-minute call</h3><p className="mt-2 text-slate-300">Tell us where leads get missed or which task takes up your team’s time.</p></li>
            <li><h3 className="text-xl font-bold">Audit and plan</h3><p className="mt-2 text-slate-300">We map the workflow and agree what to deliver, what it costs and how we’ll measure it.</p></li>
            <li><h3 className="text-xl font-bold">Launch and review</h3><p className="mt-2 text-slate-300">We set up the agreed workflow. Social plans include a monthly review of content and enquiries.</p></li>
          </ol>
        </div>
      </section>
      <section className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-16 md:grid-cols-2">
        <div><h2 className="text-2xl font-bold">Meet Deepak</h2><p className="mt-3 text-slate-600">See how Deepak thinks about content and production at <a href="https://www.instagram.com/deepoffduty/" className="font-semibold text-sky-800 underline">@deepoffduty</a>.</p></div>
        <div><h2 className="text-2xl font-bold">Choose a starting scope</h2><p className="mt-3 text-slate-600">Ask about monthly content, a gym or CRM rollout, or a website with a clear enquiry workflow.</p></div>
      </section>
      <GLFAQ faqs={generalFaqs} />
      <section className="bg-slate-100 px-6 py-16 text-center">
        <h2 className="mb-5 text-3xl font-bold">What should work better in your business?</h2>
        <WhatsAppCTA text="Book a free 15-minute call" message="Hi Shaibya Solutions, I’d like to book a 15-minute call." />
      </section>

      <Footer />

    </main>
  );
}
