import type { Project } from "@/types/project";

export const projects: readonly Project[] = [
  {
    slug: "bramasoft-technologies",
    index: "01",
    name: "Bramasoft Technologies",
    tagline: "Engineering secure digital systems for tomorrow.",
    role: "Builder · Engineer",
    period: "2024 — ongoing",
    status: "production",
    url: "https://bramasoft.ca",
    category: "product",
    highlightStack: ["Next.js", "OpenAPI", "Cloud & DevOps", "Edge compute"],
    sectors: [
      "Government",
      "Public safety",
      "Finance",
      "Telecommunications",
      "Healthcare",
      "Transport",
      "Energy",
      "Industry",
      "International organizations",
      "SMEs & startups",
    ],
    disciplines: [
      "Software engineering",
      "Cybersecurity",
      "Artificial intelligence",
      "IoT",
      "Robotics",
      "Digital infrastructure",
    ],
    stack: {
      backend: ["REST / OpenAPI", "GraphQL", "Webhooks", "API gateways"],
      cloud: ["Cloud & hybrid", "DevOps"],
      data: ["Data platforms"],
      ai: ["Computer vision", "Edge computing"],
      other: ["Vendor-neutral", "Standards-first"],
    },
    summary:
      "Bramasoft Technologies designs and integrates secure, scalable digital solutions adapted to how organizations actually operate. Six expertise areas applied across public and private sectors.",
    context:
      "A multi-discipline engineering company positioning itself at the intersection of software, infrastructure, cybersecurity and applied AI. Its pitch is explicitly standards-first and vendor-neutral.",
    problem:
      "Organizations across government, finance, healthcare and industry need production-grade digital systems without the operational risk of vendor lock-in or shallow proofs-of-concept.",
    architecture:
      "Service and solution lines organized around six expertise domains, feeding six named solution categories: digital government, secure infrastructure, cyber defence, intelligent operations, connected infrastructure, enterprise platforms.",
    decisions: [
      "Standards-first integration (REST / OpenAPI / GraphQL) to keep systems portable.",
      "Technology selection per context rather than imposed vendors.",
      "An internal Innovation Lab pipeline (exploration → pilot → deployable) so emerging tech is staged, not shipped raw.",
    ],
    verifiedBy: "public-site",
    needsInput: [
      "Your role/title to disclose publicly (founder, principal, lead — your call).",
      "A representative client or sector case to lead with.",
      "Any screenshots or deployment imagery you are comfortable publishing.",
    ],
  },
  {
    slug: "medscanplus",
    index: "02",
    name: "MedScanPlus",
    tagline: "AI-assisted clinical scanning for front-line care.",
    role: "Builder · Engineer",
    period: "To confirm",
    status: "in-development",
    url: "https://medscanplus.ca",
    category: "product",
    highlightStack: ["AI", "Medical imaging", "Full-stack", "TBD"],
    sectors: ["Healthcare"],
    disciplines: ["AI integration", "Clinical tooling", "Full-stack web"],
    stack: {
      frontend: ["TBD — please confirm"],
      backend: ["TBD — please confirm"],
      ai: ["LLM integration", "Medical imaging pipeline (TBD)"],
    },
    summary:
      "A healthcare technology product applying AI to clinical scanning workflows. No clinical outcome metrics are published here until you verify them in writing.",
    verifiedBy: "placeholder",
    needsInput: [
      "One paragraph: the clinical problem and the compliance boundary you operate within.",
      "Your exact role (architect / engineer / founder).",
      "Technology stack confirmation.",
      "Any screenshots, architecture sketches, or links you can share.",
      "No clinical outcome numbers will be published without your written confirmation.",
    ],
  },
  {
    slug: "bramaflow",
    index: "03",
    name: "BramaFlow",
    tagline: "Smart queue and appointment management for service businesses.",
    role: "Product engineer",
    period: "To confirm",
    status: "concept",
    category: "product",
    highlightStack: ["Next.js", "Realtime", "Postgres", "SaaS"],
    sectors: ["SaaS", "Local services"],
    disciplines: ["Full-stack web", "SaaS", "Automation"],
    stack: {
      frontend: ["Next.js (TBD)", "React"],
      backend: ["Server actions (TBD)", "Realtime"],
      data: ["Postgres (TBD)"],
      cloud: ["Managed hosting"],
    },
    summary:
      "A smart queue and appointment platform for barbershops and other service businesses — realtime slot allocation, walk-in prediction, and operator-facing dashboards.",
    verifiedBy: "founder-brief",
    needsInput: [
      "Stack confirmation and any live URL or beta program.",
      "The specific operator pain point you built against.",
      "One or two interface screenshots.",
    ],
  },
  {
    slug: "tchad-services",
    index: "04",
    name: "Tchad Services — E-Government",
    tagline: "Digital public-service infrastructure for everyday citizens.",
    role: "Technical lead (concept)",
    period: "Concept",
    status: "concept",
    category: "public-sector",
    highlightStack: ["Identity", "API gateway", "Sovereign cloud", "Low-bandwidth"],
    sectors: ["Public sector", "E-government"],
    disciplines: ["Digital infrastructure", "Full-stack web", "Identity"],
    stack: {
      frontend: ["Next.js (TBD)"],
      backend: ["API gateway", "Service orchestration"],
      data: ["Postgres (TBD)"],
      cloud: ["Sovereign hosting (TBD)"],
    },
    summary:
      "A digital public-service concept: unified identity, service discovery and request pipelines for everyday citizen interactions with government — designed to work on low-bandwidth networks.",
    verifiedBy: "founder-brief",
    needsInput: [
      "Scope confirmation: which services, which agency context.",
      "Any artifacts — architecture sketch, user journey, pilot deck.",
      "Preferred public framing (concept vs. prototype vs. active initiative).",
    ],
  },
  {
    slug: "genomines",
    index: "05",
    name: "Genomines",
    tagline: "Public digital surfaces for a biotech critical-metals venture.",
    role: "Contributor",
    period: "To confirm",
    status: "production",
    url: "https://www.genomines.com",
    category: "client",
    highlightStack: ["Web", "Design engineering", "Biotech site", "To confirm"],
    sectors: ["Biotech", "Critical metals", "Battery supply chain"],
    disciplines: ["Full-stack web", "Design engineering"],
    stack: {
      other: ["Scope to confirm"],
    },
    summary:
      "Genomines is a Paris-area biotech developing “metal farms” — genetically enhanced plants that extract battery-grade nickel from low-grade soils. The public site features two flagship surfaces, “The Hyperaccumulator” and “Systemic Return,” and is publicly credited to the Iron Velvet studio. Contribution details below reflect my own involvement, not authorship of the full site.",
    context:
      "Genomines positions itself as “biological infrastructure for critical metal extraction.” The public marketing site is the primary externally-visible surface; its company facts (location, funding, team) are independently verifiable from the public site and press.",
    verifiedBy: "founder-brief",
    needsInput: [
      "Which specific sections, features, or surfaces of genomines.com you contributed to.",
      "The team context (through Iron Velvet, direct engagement, or other).",
      "Dates — month/year start and end or 'ongoing'.",
      "Stack specifics (Webflow? Next.js? Three.js? headless CMS?).",
    ],
  },
  {
    slug: "community-platforms",
    index: "06",
    name: "Community & Organization Platforms",
    tagline: "Modern websites, member directories and donation pipelines for organizations.",
    role: "Full-stack developer",
    period: "Ongoing",
    status: "ongoing",
    category: "client",
    highlightStack: ["Next.js", "WordPress", "Payments", "Odoo"],
    sectors: ["Non-profit", "Community", "SMB"],
    disciplines: ["Full-stack web", "CMS", "Payments"],
    stack: {
      frontend: ["Next.js", "React"],
      cms: ["WordPress", "Headless CMS"],
      other: ["Odoo (business systems)", "Stripe-class payment integrations"],
    },
    summary:
      "A rolling series of production builds for organizations and communities: public-facing websites, member platforms, and donation / membership payment flows, with CMS choices matched to each client's operating team.",
    verifiedBy: "founder-brief",
    needsInput: [
      "Which specific clients (if any) you want to name publicly.",
      "One or two screenshots or anonymized layout references.",
      "Any constraint or technical decision worth highlighting (e.g. headless vs. monolithic CMS, payment-rail choice).",
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function projectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
