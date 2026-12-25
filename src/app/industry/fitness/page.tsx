import Link from "next/link";
import { metadataFor } from "@/lib/seo/metadata";
import { pageGraph } from "@/lib/seo/schema";
import JsonLd from "@/components/seo/JsonLd";
import { OfferPage } from "@/components/pages/services/OfferPage";

const path = "/industry/fitness";
export const metadata = metadataFor(path);
const title = "Gym management software for Nagpur gyms";
const faqs = [
  { q: "How long does setup take?", a: "We estimate after reviewing your data and the workflows you want to launch first." },
  { q: "Can we migrate existing member data?", a: "Bring a sample spreadsheet or an export so we can check the fields, duplicates and missing records before quoting." },
  { q: "What support is available?", a: "We agree staff training and post-launch support in the project scope." },
  { q: "Can you connect biometric devices or UPI?", a: "Share the device or payment provider. We confirm compatibility and integration scope during discovery." },
];

export default function FitnessPage() {
  return (
    <>
      <JsonLd data={pageGraph(path, { service: { name: title, serviceType: title }, faqs })} />
      <OfferPage
        art={{ src: "/images/solutions/fitlife.webp", alt: "Illustration of a mobile fitness dashboard with workout, class and membership tiles" }}
        title={title}
        intro="See whose plan is expiring, which payments are due and what happened to each trial enquiry. We design the workflow around how your front desk already works."
        items={[
          "Member profiles and membership plans",
          "Renewal dates, dues and payment records",
          "Attendance for staff check-in",
          "WhatsApp renewal reminders, scoped to your setup",
          "Enquiry → trial → join pipeline",
          "Branch reporting where needed",
        ]}
        steps={[
          { title: "Review your front desk", text: "Show us how you record attendance, payments and trials today." },
          { title: "Plan the migration", text: "We review your member data, confirm fields and agree which workflows go live first." },
          { title: "Train and hand over", text: "We walk staff through check-in, renewals and reporting, and agree the support plan." },
        ]}
        related={[{ href: "/services/digital-marketing", label: "Social media management" }, { href: "/contact", label: "Discuss requirements" }]}
        faqs={faqs}
        message="GYM — Hi Shaibya Solutions, I’d like to discuss gym software."
      >
        <section className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-3xl font-bold">We also run your Instagram</h2>
          <p className="mt-4 max-w-2xl text-slate-600">Plan coach introductions, class reels and trial invitations, then give each enquiry a next step.</p>
          <dl className="mt-6 grid max-w-3xl gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:grid-cols-3" aria-label="Illustrative monthly report">
            <div><dt className="font-bold">Content</dt><dd className="text-slate-600">Reels and posts published</dd></div>
            <div><dt className="font-bold">Enquiries</dt><dd className="text-slate-600">DMs and trial requests</dd></div>
            <div><dt className="font-bold">Next test</dt><dd className="text-slate-600">Compare coach demos with class previews</dd></div>
          </dl>
          <Link href="/services/digital-marketing" className="mt-4 inline-flex min-h-11 items-center font-semibold text-sky-800 underline">Explore social media management</Link>
        </section>
      </OfferPage>
    </>
  );
}
