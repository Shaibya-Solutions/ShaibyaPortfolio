"use client";

import type React from "react";
import { useEffect } from "react";

interface LenisProviderProps {
  children: React.ReactNode;
}

export function LenisProvider({ children }: LenisProviderProps) {
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let cleanup: (() => void) | undefined;
    let generation = 0;
    async function sync() {
      const current = ++generation;
      cleanup?.();
      cleanup = undefined;
      if (!desktop.matches) return;
      const { default: Lenis } = await import("lenis");
      if (current !== generation) return;
      const lenis = new Lenis({ autoRaf: true });
      cleanup = () => lenis.destroy();
    }
    void sync();
    desktop.addEventListener("change", sync);
    return () => {
      generation++;
      cleanup?.();
      desktop.removeEventListener("change", sync);
    };
  }, []);
  return children;
}
