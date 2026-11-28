import { profile } from "./profile";

export const navItems = [
  { id: "01", label: "Index", href: "/" },
  { id: "02", label: "Selected Work", href: "/#work" },
] as const;

export const contactHref = `mailto:${profile.contact.email}`;

export type NavItem = (typeof navItems)[number];
