"use client";

export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <main className="grid min-h-dvh place-items-center bg-slate-950 p-6 text-slate-100">
      <div role="alert" className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <h1 className="text-2xl font-bold !text-white">Couldn’t open Shaibya CMS</h1>
        <p className="mt-2 text-sm text-slate-300">Try loading the dashboard again.</p>
        <button type="button" onClick={reset} className="mt-5 min-h-11 rounded-lg bg-sky-700 px-4 font-semibold text-white hover:bg-sky-600">Try again</button>
      </div>
    </main>
  );
}
