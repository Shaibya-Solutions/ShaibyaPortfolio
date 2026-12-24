type EnquiryEvent = "whatsapp_click" | "call_click" | "email_click" | "form_submit" | "instagram_click" | "audit_request";

export function trackEnquiry(event: EnquiryEvent) {
  const browser = window as Window & { dataLayer?: { event: EnquiryEvent; page_path: string }[] };
  (browser.dataLayer ??= []).push({ event, page_path: window.location.pathname });
}

export function whatsappHref(message: string, phone: string, search = "") {
  const parameters = new URLSearchParams(search);
  const attribution = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].flatMap((key) => {
    const value = parameters.get(key)?.trim();
    return value && /^[\p{L}\p{N} _.-]{1,80}$/u.test(value) ? [`${key}: ${value}`] : [];
  });
  return `https://wa.me/${phone.replace(/^\+/, "")}?text=${encodeURIComponent([message, ...attribution].join("\n"))}`;
}
