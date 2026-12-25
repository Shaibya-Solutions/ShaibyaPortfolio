import { OfferPage } from "./OfferPage";
import Link from "next/link";

export const socialFaqs = [
  { q: "Do you work with gyms and property businesses?", a: "Yes. We can plan content around gym trials and memberships, or property enquiries and site visits." },
  { q: "Who handles enquiries from Instagram?", a: "We agree who replies, what details to collect and when to hand an enquiry to your team before posting begins." },
  { q: "What does a monthly report include?", a: "We review what was published, the reach and engagement it earned, and the enquiries your team was able to track. Then we agree what to test next." },
];

const exampleCalendar = [
  ["Week 1", "Coach introduction + trial booking", "Property walkthrough + viewing invitation"],
  ["Week 2", "Membership options carousel", "Location and commute carousel"],
  ["Week 3", "Class demo reel + question sticker", "Layout reel + buyer Q&A"],
  ["Week 4", "Trial follow-up + monthly review", "Site-visit reminder + monthly review"],
];

export function SocialMediaPage() {
  return (
    <OfferPage
      art={{ src: "/images/social/creator-shoot.webp", alt: "Illustrative cafe content shoot with a camera operator and barista" }}
      title="Social media management in Nagpur"
      intro="Give people a reason to enquire and a clear way to reach your team. We plan what to publish, who replies and what you’ll see in the monthly report."
      items={["Monthly content calendar and captions", "Reels, carousels and stories", "Posting and approvals", "DM replies and lead handoff", "Monthly reporting and next steps"]}
      steps={[
        { title: "Review your account", text: "We discuss what you sell, who you want to reach and where enquiries go today." },
        { title: "Agree a calendar", text: "We set themes, formats, shoot requirements, posting dates and approval owners." },
        { title: "Publish and review", text: "We track content and enquiry signals, then use them to plan the next month." },
      ]}
      related={[{ href: "/industry/fitness", label: "Gym software" }, { href: "/industry/real-estate", label: "Real estate CRM" }]}
      faqs={socialFaqs}
      message="SOCIAL — Hi Shaibya Solutions, I’d like to discuss social media management."
    >
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-bold">Sample monthly content calendar</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {exampleCalendar.map(([week, gym, property]) => (
            <div key={week} className="rounded-2xl border border-slate-200 p-5">
              <h3 className="font-bold">{week}</h3>
              <dl className="mt-3 space-y-2 text-sm"><dt className="font-semibold text-sky-800">Gym</dt><dd>{gym}</dd><dt className="font-semibold text-sky-800">Property</dt><dd>{property}</dd></dl>
            </div>
          ))}
        </div>
        <Link href="/contact?service=instagram-audit#contact-form" className="mt-5 inline-flex min-h-11 items-center font-semibold text-sky-800 underline">Ask for an Instagram audit</Link>
      </section>
    </OfferPage>
  );
}
