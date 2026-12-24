import ContactClient from "@/components/pages/contact/ContactClient";
import { metadataFor } from "@/lib/seo/metadata";
import { pageGraph } from "@/lib/seo/schema";
import JsonLd from "@/components/seo/JsonLd";

export const metadata = metadataFor("/contact");

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const auditRequested = (await searchParams).service === "instagram-audit";
  return <><JsonLd data={pageGraph("/contact", { type: "ContactPage" })} /><ContactClient auditRequested={auditRequested} /></>;
}
