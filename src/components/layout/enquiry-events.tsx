"use client";

import { useEffect } from "react";
import { trackEnquiry, whatsappHref } from "@/lib/enquiry-tracking";

export function EnquiryEvents() {
  useEffect(() => {
    const drafts = new WeakMap<HTMLAnchorElement, { original: string; updated: string }>();
    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const url = new URL(link.href);
      if (url.hostname === "wa.me") {
        trackEnquiry("whatsapp_click");
        const phone = url.pathname.slice(1);
        if (/^\d+$/.test(phone)) {
          const previous = drafts.get(link);
          const message = previous?.updated === link.href
            ? previous.original
            : url.searchParams.get("text") ?? "Hi Shaibya Solutions, I’d like to discuss a project.";
          link.href = whatsappHref(message, phone, window.location.search);
          drafts.set(link, { original: message, updated: link.href });
        }
      } else if (url.protocol === "tel:") {
        trackEnquiry("call_click");
      } else if (url.protocol === "mailto:") {
        trackEnquiry("email_click");
      } else if (["instagram.com", "www.instagram.com"].includes(url.hostname)) {
        trackEnquiry("instagram_click");
      }
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
