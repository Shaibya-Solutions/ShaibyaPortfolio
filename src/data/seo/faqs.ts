import type { VisibleFaq } from "@/lib/seo/schema";

export const generalFaqs = [
  {
    q: "How long does it take to build a website?",
    a: "We estimate after reviewing the pages, content, integrations and approval process. We share milestones and a delivery plan with the quote."
  },
  {
    q: "Can you handle RERA requirements for real estate?",
    a: "We can include registration numbers and disclosure fields in property pages and CRM records. Your team reviews what applies and approves the content before publication."
  },
  {
    q: "Do you provide ongoing support after launch?",
    a: "We agree handover, training and ongoing support in the project scope so your team knows who to contact after launch."
  },
  {
    q: "I'm not tech-savvy. Can I still use your systems?",
    a: "Absolutely. Our solutions are designed for business owners and teams—not just technical users. We focus on creating simple, intuitive experiences that are easy to adopt. If you can use everyday tools like WhatsApp, you can confidently use our systems. We also provide hands-on training to help your team get started."
  },
  {
    q: "What is included in social media management?",
    a: "We agree a content calendar and approval workflow, create reels, carousels and stories, plan who replies to enquiries, and review what happened each month."
  },
  {
    q: "What happens on the free 15-minute call?",
    a: "Tell us about your business and the workflow or enquiry problem you want to improve. We'll identify what information is needed to scope the next step."
  }
] as const satisfies readonly VisibleFaq[];
