export type ProjectStatus =
  | "production"
  | "in-development"
  | "concept"
  | "ongoing"
  | "archived";

export type ProjectCategory =
  | "product"
  | "public-sector"
  | "client"
  | "experiment";

export type ProjectVerification =
  | "public-site"
  | "founder-brief"
  | "placeholder";

export type ProjectStack = {
  frontend?: readonly string[];
  backend?: readonly string[];
  data?: readonly string[];
  cloud?: readonly string[];
  ai?: readonly string[];
  cms?: readonly string[];
  other?: readonly string[];
};

export type Project = {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  role: string;
  period: string;
  status: ProjectStatus;
  url?: string;
  category: ProjectCategory;
  sectors: readonly string[];
  disciplines: readonly string[];
  stack: ProjectStack;
  highlightStack: readonly string[];
  summary: string;
  context?: string;
  problem?: string;
  architecture?: string;
  decisions?: readonly string[];
  challenges?: string;
  outcome?: string;
  next?: string;
  verifiedBy: ProjectVerification;
  needsInput?: readonly string[];
};
