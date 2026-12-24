"use client";

import { useState } from "react";
import Link from "next/link";
import { site } from "@/config/site";
import { trackEnquiry, whatsappHref } from "@/lib/enquiry-tracking";
import { motion } from "framer-motion";
import { SiteHeader } from "@/components/layout/header/site-header";
import { Footer } from "@/components/ui/footer-section";
import ContactOrbitHero from "@/components/ui/contact-orbit-hero";
import { FaPhone, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import { IoMail } from "react-icons/io5";

export default function ContactClient({ auditRequested }: { auditRequested: boolean }) {
  const [formData, setFormData] = useState({ name: "", business: "", city: "", instagram: "", service: auditRequested ? "Instagram Audit" : "Social Media Management", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, business, city, instagram, service, message } = formData;
    const text = ["Hi Shaibya Solutions,", `Name: ${name}`, `Business: ${business}`, `City: ${city}`, instagram.trim() && `Instagram: ${instagram.trim()}`, `Service: ${service}`, `Need: ${message}`].filter(Boolean).join("\n");
    trackEnquiry("form_submit");
    if (service === "Instagram Audit") trackEnquiry("audit_request");
    trackEnquiry("whatsapp_click");
    window.location.assign(whatsappHref(text, site.telephone, window.location.search));
  };

  return (
    <main className="bg-white text-slate-900 min-h-screen flex flex-col overflow-x-hidden">
      <SiteHeader />

      {/* 1. ORBIT HERO */}
      <ContactOrbitHero />

      {/* 2. FORM + CONTACT INFO */}
      <section id="contact-form" className="py-20 bg-slate-50 relative">
        {/* Subtle top fade from hero */}
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-white to-transparent pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 relative z-10">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-sky-500 mb-3">
              Get in Touch
            </p>
            <h2
              className="text-3xl md:text-4xl font-bold text-gray-900"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              Send us a message
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="grid md:grid-cols-5 gap-0 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden"
          >
            {/* Contact Info */}
            <div className="md:col-span-2 bg-gradient-to-br from-[#bae6fd] via-[#7dd3fc] to-[#38bdf8] text-slate-800 p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-6" style={{ fontFamily: "var(--font-syne)" }}>
                  Contact Information
                </h3>
                <p className="text-slate-600 mb-10 leading-relaxed">
                  Whether you have a clear project in mind or just want to explore possibilities, we&apos;re here to chat.
                </p>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <FaPhone className="text-slate-500 mt-1" size={18} />
                    <div>
                      <div className="font-semibold text-sm text-slate-500 mb-1">Phone / WhatsApp</div>
                      <a href="tel:+917498341146" className="hover:text-sky-700 transition">+91 7498341146</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <IoMail className="text-slate-500 mt-1" size={20} />
                    <div>
                      <div className="font-semibold text-sm text-slate-500 mb-1">Email</div>
                      <a href="mailto:shaibyasolutions@gmail.com" className="break-all hover:text-sky-800 transition">shaibyasolutions@gmail.com</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <FaMapMarkerAlt className="text-slate-500 mt-1" size={18} />
                    <div>
                      <div className="font-semibold text-sm text-slate-500 mb-1">Locations</div>
                      <div>{site.address.streetAddress}, {site.address.addressLocality} {site.address.postalCode}<br />{site.address.addressRegion}, India<br />Also serving clients across India and internationally</div>
                      <p className="mt-2 text-sm text-slate-700">Message us to arrange a call or visit.</p>
                      <a href={site.googleBusinessProfile} target="_blank" rel="noopener noreferrer" className="text-sm text-sky-700 hover:underline">View on Google Maps</a>
                      <iframe
                        title="Map of Ramdaspeth, Nagpur"
                        src="https://www.google.com/maps?q=Ramdaspeth%2C%20Nagpur%20440012&output=embed"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="mt-4 h-40 w-full rounded-xl border border-sky-300"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative circle */}
              <div className="mt-10 flex justify-end">
                <div className="w-28 h-28 rounded-full bg-sky-200/40 border border-sky-200/60" />
              </div>
            </div>

            {/* Form */}
            <div className="min-w-0 md:col-span-3 p-6 sm:p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-semibold text-gray-700">Your Name</label>
                    <input
                      type="text" id="name" name="name" required
                      value={formData.name} onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500/40 focus:border-sky-500 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="business" className="text-sm font-semibold text-gray-700">Business Name</label>
                    <input
                      type="text" id="business" name="business" required
                      value={formData.business} onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500/40 focus:border-sky-500 transition-colors"
                      placeholder="Your company"
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm font-semibold text-slate-700">
                    City
                    <input name="city" autoComplete="address-level2" required value={formData.city} onChange={handleChange} className="min-h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 focus-visible:outline-2 focus-visible:outline-sky-700" />
                  </label>
                  <label className="grid gap-2 text-sm font-semibold text-slate-700">
                    Instagram handle {formData.service !== "Instagram Audit" && "(optional)"}
                    <input name="instagram" required={formData.service === "Instagram Audit"} value={formData.instagram} onChange={handleChange} className="min-h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 focus-visible:outline-2 focus-visible:outline-sky-700" />
                  </label>
                </div>
                <div className="space-y-2">
                  <label htmlFor="service" className="text-sm font-semibold text-gray-700">What do you need help with?</label>
                  <select
                    id="service" name="service"
                    value={formData.service} onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500/40 focus:border-sky-500 transition-colors appearance-none"
                  >
                    <option>Social Media Management</option>
                    {auditRequested && <option>Instagram Audit</option>}
                    <option>Gym Software</option>
                    <option>Real Estate CRM</option>
                    <option>Website</option>
                    <option>WhatsApp Automation</option>
                    <option value="AI Solution">AI / Automation Solution</option>
                    <option value="Custom Software / MVP">Custom Software / MVP</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold text-gray-700">Tell us about your project</label>
                  <textarea
                    id="message" name="message" required
                    value={formData.message} onChange={handleChange}
                    rows={4}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500/40 focus:border-sky-500 transition-colors resize-none"
                    placeholder="We're looking to automate our lead capture..."
                  />
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Continuing opens WhatsApp with your details as a draft. Read our{' '}
                  <Link href="/privacy-policy" className="text-sky-600 underline underline-offset-4">Privacy Policy</Link>{' '}
                  to learn how enquiries are handled.
                </p>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#bae6fd] via-[#7dd3fc] to-[#38bdf8] hover:brightness-95 text-slate-800 font-bold py-4 px-6 rounded-xl transition-all hover:shadow-lg hover:shadow-sky-300/30 active:scale-[0.98]"
                >
                  <FaWhatsapp size={20} /> Send via WhatsApp
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
