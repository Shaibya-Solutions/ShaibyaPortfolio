import Link from "next/link";
import { metadataFor } from "@/lib/seo/metadata";
import { pageGraph } from "@/lib/seo/schema";
import JsonLd from "@/components/seo/JsonLd";
import { OfferPage } from "@/components/pages/services/OfferPage";

const path = "/industry/real-estate";
export const metadata = metadataFor(path);
const title = "Real estate CRM and lead automation in Nagpur";
const faqs = [
  { q: "Can you connect ads or property portals?", a: "We review each provider’s access, API and permissions before committing to an integration." },
  { q: "Can the CRM store MahaRERA project details?", a: "We can scope registration numbers and disclosure fields. Your team reviews its obligations and approves the content." },
  { q: "How much does a property CRM cost?", a: "Ask on WhatsApp for a scoped quote based on lead sources, team size and workflows." },
];

export default function RealEstatePage() {
  return (
    <>
      <JsonLd data={pageGraph(path, { service: { name: title, serviceType: title }, faqs })} />
      <OfferPage
        art={{ src: "/images/landing/real_estate_vertical.webp", alt: "Architectural illustration of a residential tower at dusk" }}
        title={title}
        intro="Give each property enquiry an owner, a follow-up date and a record of the last conversation. Keep listing details and site visits in the same workflow."
        items={[
          "Website enquiry capture and lead assignment",
          "WhatsApp follow-up workflows and site-visit reminders",
          "Property and unit inventory records",
          "Cost sheets and buyer enquiry notes",
          "Project registration and disclosure fields for your review",
          "Integration scoping for Meta, Google and listing platforms",
        ]}
        steps={[
          { title: "Map your enquiry sources", text: "We review where leads arrive and how agents assign and follow up with them." },
          { title: "Design the pipeline", text: "Agree stages, owner rules, reminders and the listing fields your team needs." },
          { title: "Test with your team", text: "Run a sample enquiry from capture to site visit before moving to live records." },
        ]}
        related={[{ href: "/services/digital-marketing", label: "Social media management" }, { href: "/contact", label: "Discuss requirements" }]}
        faqs={faqs}
        message="PROPERTY — Hi Shaibya Solutions, I’d like to discuss property CRM and lead automation."
      >
        <section className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-3xl font-bold">Turn property content into viewing enquiries</h2>
          <p className="mt-4 max-w-2xl text-slate-600">Pair walkthrough reels and location carousels with a clear route from Instagram DM to the agent handling site visits.</p>
          <Link href="/services/digital-marketing" className="mt-4 inline-flex min-h-11 items-center font-semibold text-sky-800 underline">Explore social media management</Link>
        </section>
      </OfferPage>
    </>
  );
}
