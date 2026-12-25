import { AdminSkeleton } from "@/components/admin/AdminFeedback";

export default function Loading() {
  return <main className="min-h-dvh bg-slate-950 p-6 text-slate-100"><div className="mx-auto max-w-4xl py-12"><AdminSkeleton label="Opening Shaibya CMS…" /></div></main>;
}
