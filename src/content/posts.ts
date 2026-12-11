import type { PostCard } from "./types";
import { articles as newArticles } from "./articles";
import { legacyArticles, legacyPosts } from "./legacy-articles";

// New guides first, then the posts moved from the old site.
export const articles = [...newArticles, ...legacyArticles];

export const posts: Record<string, PostCard> = {
  paid: {
    slug: "get-paid-on-time-kenya",
    category: "Getting paid on time",
    title: "How to get paid on time in Kenya: 7 habits of businesses that send hundreds of invoices",
    excerpt: "eTIMS invoices, reminders on WhatsApp and SMS, and M-Pesa payments matched as they arrive.",
    meta: "PayServe team · 9 min read",
    cover: { src: "/images/blog/payserve-invoice-payment.webp", alt: "Phone displaying a KES 12,500 PayServe invoice and a Pay with M-Pesa button", photo: true },
  },
  meters: {
    slug: "smart-water-meters-apartments-kenya",
    category: "Smart meters",
    title: "Smart water meters for apartments in Kenya: a practical guide for property managers",
    excerpt: "Prepaid or postpaid, what to check before you install, and how residents pay by M-Pesa.",
    meta: "PayServe team · 8 min read",
    cover: { src: "/images/meters/lora-water-meter.jpg", alt: "PayServe LoRa smart water meter" },
  },
  power: {
    slug: "smart-power-meters-kenya",
    category: "Smart meters",
    title: "Smart power meters for apartments and commercial buildings in Kenya: a practical guide",
    excerpt: "Single- or three-phase, prepaid or postpaid, and what to check before you install.",
    meta: "PayServe team · 7 min read",
    cover: { src: "/images/meters/single-phase-power-meter-payserve.jpg", alt: "Single-phase prepaid power meter" },
  },
  water: {
    slug: "reduce-non-revenue-water",
    category: "Water loss",
    title: "What Phnom Penh, Manila and Casablanca teach us about lost water",
    excerpt:
      "Phnom Penh cut losses from 72% to 6% and Casablanca saved water for 100,000 people. The same playbook works in your building.",
    meta: "PayServe team · 9 min read",
    cover: { src: "/images/meters/ultrasonic-water-meter.jpg", alt: "Ultrasonic smart water meter" },
  },
  ...legacyPosts,
};

export const plannedPosts: PostCard[] = [
  {
    category: "Getting paid on time",
    title: "PayServe or M-Pesa Bill Manager: which fits your business?",
    excerpt: "What each does, and when you need more than M-Pesa bills.",
    cover: { src: "/images/solutions/step-collect.jpg", alt: "PayServe collections on a tablet: M-Pesa and bank payments matched to invoices, with PayServe or your own Paybill", photo: true },
    meta: "Coming soon",
    planned: true,
  },
  {
    category: "eTIMS and tax",
    title: "eTIMS and invoicing explained for businesses",
    excerpt: "Who must issue eTIMS invoices, and why it affects when you get paid.",
    cover: { src: "/images/solutions/invoice-run-tablet.jpg", alt: "PayServe invoice run on a tablet: every invoice issued through KRA eTIMS", photo: true },
    meta: "Coming soon",
    planned: true,
  },
  {
    category: "Real estate",
    title: "How to collect rent with M-Pesa",
    excerpt: "Paybill references, reminders and matching rent to the right unit.",
    cover: { src: "/images/solutions/built-for-real-estate.jpg", alt: "Model house beside rising stacks of coins and a rent notebook", photo: true },
    meta: "Coming soon",
    planned: true,
  },
  {
    category: "Customer stories",
    title: "How Altura gets paid on time, every month",
    excerpt: "From manual invoicing to payment status per unit as payments arrive.",
    cover: { src: "/images/projects/altura.jpg", alt: "Altura tower, Upper Hill, at dusk", photo: true },
    meta: "Coming soon",
    planned: true,
  },
];

export const blogCategories = [
  "All", "Getting paid on time", "eTIMS and tax", "Real estate", "Smart meters", "Water loss", "Customer stories",
];
