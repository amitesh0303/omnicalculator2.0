import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { categories, getCategory } from "@/lib/calculators/categories";
import { getCalculatorsByCategory } from "@/lib/calculators/registry";
import { AdSlot } from "@/components/ads/AdSlot";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = getCategory(categorySlug);
  if (!category) return {};

  return {
    title: `${category.title} Calculators`,
    description: `${category.shortDescription}. Explore all free ${category.title.toLowerCase()} calculators on ${site.name}.`,
    alternates: { canonical: `/${category.slug}` },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: categorySlug } = await params;
  const category = getCategory(categorySlug);
  if (!category) notFound();

  const items = getCalculatorsByCategory(category.slug);

  return (
    <div className="bg-slate-50">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <nav className="mb-4 text-sm text-slate-500">
            <Link href="/" className="hover:text-blue-600">
              Home
            </Link>{" "}
            / <span className="text-slate-700">{category.title}</span>
          </nav>
          <h1 className="text-3xl font-extrabold text-slate-900">
            {category.icon} {category.title} Calculators
          </h1>
          <p className="mt-2 max-w-2xl text-slate-600">{category.shortDescription}</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <AdSlot variant="leaderboard" />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((calc) => (
            <Link
              key={calc.slug}
              href={`/calculators/${calc.slug}`}
              className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
            >
              <h2 className="font-semibold text-slate-900 group-hover:text-blue-600">
                {calc.title}
              </h2>
              <p className="mt-1.5 text-sm text-slate-500">{calc.description}</p>
            </Link>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <AdSlot variant="leaderboard" />
      </div>
    </div>
  );
}
