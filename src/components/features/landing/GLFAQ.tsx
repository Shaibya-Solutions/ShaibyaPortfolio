import type { VisibleFaq } from "@/lib/seo/schema";

export default function GLFAQ({ faqs }: { faqs: readonly VisibleFaq[] }) {
  return (
    <section id="faq" className="scroll-mt-24 bg-white px-6 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_2fr]">
        <h2 className="text-3xl font-bold tracking-tight">Frequently asked questions</h2>
        <div className="space-y-3">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group rounded-xl border border-slate-200 bg-slate-50">
              <summary className="min-h-11 cursor-pointer rounded-xl px-5 py-4 font-semibold focus-visible:outline-2 focus-visible:outline-sky-700">{q}</summary>
              <p className="px-5 pb-5 leading-relaxed text-slate-700">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
