// Homepage copy from the Figma "Homepage" frame (Portfolio 2026, node 2086:36).
// Hardcoded for now — the next step is to move this into Sanity so it can be
// edited in the Studio. Keep the shape of these objects when doing so.

export type ProjectImageShape = "wide" | "square"; // wide = 325×210, square = 210×210

export interface HomeProject {
  client: string;
  service: string;
  year: string;
  context: string;
  href: string;
  // Image placeholders, left to right. Real images come later.
  images: ProjectImageShape[];
}

export interface HomeLink {
  label: string;
  href: string;
}

export const homeContent = {
  name: "Jagoda Kondratiuk",
  nav: [
    { label: "Projects", href: "/#projects" },
    { label: "About", href: "/#about" },
  ] as HomeLink[],

  // "brand‑led" uses a non-breaking hyphen so the line breaks like in Figma
  intro:
    "UX/UI designer for e-commerce and websites, creating clear, brand‑led experiences and auditing stores to turn more visitors into customers.",
  contactButton: { label: "Contact", href: "/contact" } as HomeLink,

  skills: [
    "E-commerce Design",
    "UX / UI Design",
    "Web Design",
    "CRO & UX Audits",
    "Email Design",
    "Visual Identity",
    "Photography",
  ],
  tools: ["Figma", "Adobe Creative Suits", "Shopify"],

  projectButtonLabel: "See project",
  // TODO: link the others once their pages exist in Sanity
  projects: [
    {
      client: "Vondels",
      service: "UI/UX Redesign",
      year: "2026",
      context: "GoodKarma Agency",
      href: "/projects/vondels",
      images: ["wide", "square", "square"],
    },
    {
      client: "Rods&Cones",
      service: "CRO Audit & Redesign",
      year: "2025",
      context: "Freelance",
      href: "#",
      images: ["square", "wide"],
    },
    {
      client: "Bundleboon",
      service: "UI/UX Design",
      year: "2023",
      context: "GoodKarma Agency",
      href: "#",
      images: ["square", "wide", "square"],
    },
    {
      client: "Moiizo",
      service: "UI/UX Design",
      year: "2023",
      context: "GoodKarma Agency",
      href: "#",
      images: ["square", "wide"],
    },
    {
      client: "Tomas Kmet",
      service: "Web Design",
      year: "2025",
      context: "Freelance",
      href: "#",
      images: ["wide", "square"],
    },
    {
      client: "E-commerce Audits",
      service: "CRO&UX Audits",
      year: "2024 - 2026",
      context: "Freelance",
      href: "#",
      images: ["square", "square", "wide"],
    },
    {
      client: "[Brand name]",
      service: "Brand Identity",
      year: "2026",
      context: "Freelance",
      href: "#",
      images: ["wide", "square"],
    },
  ] as HomeProject[],

  aboutLabel: "About",
  bio: [
    "I'm Jagoda, a UX/UI designer working with brands on websites, e-commerce and conversion-focused redesigns. I design online stores, landing pages and email templates, and I run CRO & UX audits that show brands where their site is losing customers and what to change. My work covers UX analysis, information architecture and UI design, taking projects from first wireframes through to developer handoff and QA.",
    "I came to UX/UI through photography and graphic design. That background gave me an eye for composition, light and detail, and it still shapes how I design layouts and present products. I also work as an interior and product photographer.",
    "I work with agencies, studios and brands across international markets, currently splitting my time between freelance projects and a part-time role at GoodKarma Agency in Amsterdam.",
  ],
  skillsLabel: "Skills",
  toolsLabel: "Tools",
  contactLabel: "Contact",
  socialLabel: "Social",
  // TODO: add the real e-mail address and booking link
  contactLinks: [
    { label: "E-mail", href: "#" },
    { label: "Book a call", href: "#" },
  ] as HomeLink[],
  socialLinks: [
    { label: "Instagram", href: "https://www.instagram.com/jagodakondratiuk/" },
    {
      label: "Linkedin",
      href: "https://www.linkedin.com/in/jagodakondratiuk/",
    },
    { label: "Pinterest", href: "https://pl.pinterest.com/jagodakondratiuk/" },
    { label: "Behance", href: "https://www.behance.net/jagodakondratiuk" },
    { label: "Dribbble", href: "https://dribbble.com/JagodaKondratiuk" },
  ] as HomeLink[],

  footer: "© 2026 Jagoda Kondratiuk  |  All rights reserved",
};
