export interface Project {
  slug: string;
  kicker: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  tags: string[];
  caseHref: string;
  liveHref: string;
  repoHref: string;
  featured?: string;
  featuredSpan?: "full" | "half";
  status?: "In-Progress" | "Completed/Shipped";
}

export const PROJECTS: Project[] = [
  //Vin-Sight
  {
    slug: "vin-sight",
    kicker: "Chrome Extension • PoC",
    title: "VIN-SIGHT",
    summary:
      "AI-powered Chrome extension for Service Advisors & Techs. Bridges the gap between raw NHTSA data and actionable shop specs. Instantly decodes 17-digit VINs via Gemini AI to retrieve oil capacities, drain plug sizes, thread pitches, and torque specs. Streamlines vehicle intake and eliminates manual database lookups.",
    image: "/images/vin-sight.png",
    imageAlt: "VIN_SIGHT extension interface showing decoded vehicle specs.",
    tags: [
      "Chrome Extension",
      "Manifest V3",
      "JavaScript",
      "HTML",
      "CSS",
      "Gemini AI API",
      "NHTSA API",
      "Side Panel API",
      "REST API",
      "Chrome Storage",
    ],
    caseHref: "/projects/vin-sight",
    liveHref: "/video/vin-sight-demo.wbm",
    repoHref: "https://github.com/corbinreak/VIN-SIGHT",
    featured: "true",
    featuredSpan: "full",
    status: "Completed/Shipped",
  },
];
