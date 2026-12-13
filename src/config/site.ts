export const siteConfig = {
  name: "Nanma Info Solutions",
  shortName: "NIS",
  legalName: "Nanma Info Solutions",
  tagline: "Technology. Innovation. Trust.",
  taglineDisplay: "TECHNOLOGY · INNOVATION · TRUST",
  description:
    "Nanma Info Solutions (NIS) is a technology solutions company based at Technopark, Thiruvananthapuram, Kerala, India. Technology. Innovation. Trust.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_IN",
  email: "info@nanmainfosolutions.com",
  supportEmail: "support@nanmainfosolutions.com",
  phoneDisplay: "+91 98474 77705",
  phoneTel: "+919847477705",
  whatsappNumber: "919847477705",
  whatsappMessage: "Hello NIS, I would like to talk about a project.",
  website: "https://nanmainfosolutions.com",
  address: {
    line1: "Globcom",
    line2: "Technopark Phase 3",
    city: "Thiruvananthapuram",
    region: "Kerala",
    postalCode: "695581",
    country: "India",
  },
  hours: "[CONFIRM] Monday–Friday, 10:00–18:00 IST",
  bookingUrl: "https://example.com/book-a-call", // [CONFIRM]
  bookingLabel: "Book a 20-minute call",
  mapEmbedUrl: "", // [CONFIRM] Google Maps embed URL
  socials: {
    linkedin: "", // [CONFIRM]
    instagram: "", // [CONFIRM]
    x: "", // [CONFIRM]
  },
  analytics: {
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID ?? "",
    plausibleDomain: process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN ?? "",
  },
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "",
  showTestimonials: false,
  showStatusChip: false,
  statusChipText: "Taking on new projects",
  status: "clock",
  showScrollNotch: false,
  navAlign: "left" as "left" | "center",
  localTime: {
    place: "Kerala, India",
    timeZone: "Asia/Kolkata",
    abbr: "IST",
  },
  marqueePhrases: [
    "Technology",
    "Innovation",
    "Trust",
    "Plain language",
    "Long-term partnership",
    "Let's talk",
  ],
  footerCta: "Have a project in mind? Get in touch with our team.",
  nav: [
    { href: "/services", label: "Services" },
    { href: "/approach", label: "Approach" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;

export function whatsappHref() {
  const text = encodeURIComponent(siteConfig.whatsappMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}

export function formattedAddress() {
  const a = siteConfig.address;
  return [a.line1, a.line2, a.city, a.region, a.postalCode, a.country]
    .filter(Boolean)
    .join(", ");
}
