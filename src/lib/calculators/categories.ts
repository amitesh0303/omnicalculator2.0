import type { CategoryMeta, CategorySlug } from "./types";

export const categories: CategoryMeta[] = [
  {
    slug: "finance",
    title: "Finance & Money",
    shortDescription: "Loans, mortgages, interest, savings, tips & salary",
    icon: "💰",
  },
  {
    slug: "health",
    title: "Health & Fitness",
    shortDescription: "BMI, calories, body fat, ideal weight & more",
    icon: "🩺",
  },
  {
    slug: "math",
    title: "Math & Statistics",
    shortDescription: "Percentages, averages, equations & ratios",
    icon: "📐",
  },
  {
    slug: "everyday",
    title: "Everyday & Conversions",
    shortDescription: "Units, dates, time, fuel cost, grades & more",
    icon: "🧮",
  },
];

export function getCategory(slug: CategorySlug | string): CategoryMeta | undefined {
  return categories.find((c) => c.slug === slug);
}
