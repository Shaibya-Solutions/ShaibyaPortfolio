import Link from "next/link";

const queue = [
  { name: "Asha M.", initials: "AM", task: "Membership renewal", when: "Due today", next: "Confirm whether Asha wants to renew her monthly plan.", tone: "bg-amber-100 text-amber-900" },
  { name: "Rohan P.", initials: "RP", task: "Trial session", when: "Tomorrow", next: "Confirm the trial time and let the front desk know who’s coming.", tone: "bg-sky-100 text-sky-900" },
  { name: "Neha S.", initials: "NS", task: "Payment follow-up", when: "This week", next: "Check the payment record before following up about the outstanding balance.", tone: "bg-slate-100 text-slate-800" },
];

export default function GymWorkflowExample() {
  return (
    <section id="gym-demo" aria-labelledby="gym-workflow-heading" className="mx-auto w-full max-w-7xl scroll-mt-24 px-6 pb-16 lg:px-12 lg:pb-24">
      <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12 lg:p-12">
        <div>
          <p className="text-sm font-semibold text-sky-800">Gym management software</p>
          <h2 id="gym-workflow-heading" className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">One queue for the gym front desk</h2>
          <p className="mt-4 max-w-md leading-relaxed text-slate-700">
            Replace the membership register, trial DMs and payment notes with one view of who needs attention and what staff should do next.
          </p>
          <Link href="/industry/fitness" className="mt-4 inline-flex min-h-11 items-center font-semibold text-sky-800 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700">
            Explore gym management software <span aria-hidden="true" className="ml-2">→</span>
          </Link>
        </div>
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-t-2xl bg-slate-950 px-4 py-4 text-white sm:px-6">
            <h3 className="text-lg font-semibold text-white">Front desk queue</h3>
            <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-200">Interactive demo · sample data</span>
          </div>
          <div className="space-y-2 p-3 sm:p-5">
            {queue.map((entry) => (
              <details key={entry.name} className="group rounded-xl border border-slate-200 open:border-sky-300">
                <summary className="grid min-h-14 cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-xl px-3 py-3 focus-visible:outline-2 focus-visible:outline-sky-700 [&::-webkit-details-marker]:hidden">
                  <span className="flex min-w-0 items-center gap-3">
                    <span aria-hidden="true" className="hidden size-9 shrink-0 place-items-center rounded-full bg-sky-100 text-xs font-bold text-sky-900 sm:grid">{entry.initials}</span>
                    <span className="min-w-0">
                      <span className="block font-semibold text-slate-950">{entry.name}</span>
                      <span className="block text-sm text-slate-600">{entry.task}</span>
                    </span>
                  </span>
                  <span className="flex items-center gap-2">
                    <span className={`rounded-full px-2 py-1 text-xs font-semibold ${entry.tone}`}>{entry.when}</span>
                    <span aria-hidden="true" className="text-lg text-slate-600 group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="border-t border-slate-200 px-3 py-3 text-sm leading-relaxed text-slate-700"><strong>Next step:</strong> {entry.next}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
