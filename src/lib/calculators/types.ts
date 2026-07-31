import type { ComponentType } from "react";

export type CategorySlug = "finance" | "health" | "math" | "everyday";

export interface CategoryMeta {
  slug: CategorySlug;
  title: string;
  shortDescription: string;
  icon: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface CalculatorMeta {
  /** URL-friendly unique id, used at /calculators/[slug] */
  slug: string;
  category: CategorySlug;
  /** Short name used in nav cards */
  title: string;
  /** Longer, keyword-rich title used in <title> and <h1> */
  seoTitle: string;
  /** One-sentence summary for cards and meta description */
  description: string;
  /** Extra keywords to help with on-page SEO copy */
  keywords: string[];
  /** Plain-text explanation of the formula(s) used */
  formula: string[];
  /** Step-by-step usage instructions */
  howTo: string[];
  /** FAQ entries — also rendered as FAQPage JSON-LD for rich snippets */
  faq: FaqItem[];
  /** The interactive client component (self-contained state) */
  Component: ComponentType;
}
