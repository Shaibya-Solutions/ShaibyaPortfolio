"use client";

import { usePathname } from "next/navigation";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { site } from "@/config/site";

export function FloatingContact() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  const position = "fixed bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full text-white shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600";
  return (
    <>
      {pathname === "/" && <a className={`${position} left-4 bg-sky-700`} href={`tel:${site.telephone}`} aria-label="Call Shaibya Solutions"><FaPhoneAlt size={22} /></a>}
      <a className={`floating-whatsapp ${position} right-4 bg-emerald-700`} href={`https://wa.me/${site.telephone.slice(1)}?text=${encodeURIComponent("Hi Shaibya Solutions, I want to discuss social media / software for my business.")}`} aria-label="Chat on WhatsApp" target="_blank" rel="noopener noreferrer"><FaWhatsapp size={28} /></a>
    </>
  );
}
