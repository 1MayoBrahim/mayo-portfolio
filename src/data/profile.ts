export const profile = {
  name: "Brahim Mayo",
  role: "Full-Stack Software Developer",
  location: "Montréal, Québec · Canada",
  coordinates: "N 45°30′ · W 73°33′",
  tagline:
    "I design and engineer digital systems — from the interface people touch to the infrastructure they never see.",
  disciplines: [
    "Full-stack web",
    "Cloud & DevOps",
    "AI integration",
    "Automation",
    "Backend & APIs",
    "Linux & servers",
    "Databases",
    "Security hygiene",
  ],
  capabilities: [
    "Web engineering",
    "Cloud infrastructure",
    "AI-assisted products",
    "Automation pipelines",
    "SaaS architecture",
    "Headless CMS & Odoo",
  ],
  contact: {
    email: "hello@mayoportfolio.dev",
    github: "https://github.com/1MayoBrahim",
    linkedin: "https://www.linkedin.com/in/",
  },
} as const;

export type Profile = typeof profile;
