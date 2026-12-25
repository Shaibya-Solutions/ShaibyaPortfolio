"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { LoaderCircle } from "lucide-react";

export function BusyLabel({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center gap-2"><LoaderCircle size={16} className="motion-safe:animate-spin" aria-hidden="true" />{children}</span>;
}

export function AdminSkeleton({ label, media = false }: { label: string; media?: boolean }) {
  return (
    <div role="status" className="space-y-4">
      <p className="text-sm text-slate-300"><BusyLabel>{label}</BusyLabel></p>
      <div aria-hidden="true" className={media ? "grid grid-cols-2 gap-3 sm:grid-cols-3" : "space-y-3"}>
        {Array.from({ length: media ? 6 : 4 }, (_, index) => (
          <div key={index} className={`rounded-xl border border-slate-800 bg-slate-800/60 motion-safe:animate-pulse ${media ? "aspect-video" : "h-16"}`} />
        ))}
      </div>
    </div>
  );
}

export function AdminDialog({ title, busy, onClose, children }: {
  title: string;
  busy?: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const label = useId();
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);
  return (
    <dialog ref={ref} aria-labelledby={label} onCancel={(event) => {
      event.preventDefault();
      if (!busy) onClose();
    }} className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-4xl overflow-auto rounded-2xl border border-slate-700 bg-slate-950 p-4 text-slate-100 shadow-2xl backdrop:bg-slate-950/80 sm:p-6">
      <h2 id={label} className="mb-4 text-xl font-bold !text-white">{title}</h2>
      {children}
    </dialog>
  );
}
