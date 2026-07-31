import Link from "next/link";
import type { Metadata } from "next";
import { categories } from "@/lib/calculators/categories";
import { calculators } from "@/lib/calculators/registry";
import { AdSlot } from "@/components/ads/AdSlot";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "All Calculators",
  description: `Browse the full list of ${calculators.length}+ free calculators on ${site.name}, organized by category.`,
  alternates: { canonical: "/calculators" },
};

export default function AllCalculatorsPage() {
  return (
    <div className="bg-slate-50">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <h1 className="text-3xl font-extrabold text-slate-900">All Calculators</h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            Browse all {calculators.length} free calculators available on {site.name}.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <AdSlot variant="leaderboard" />
      </div>

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-6 sm:px-6">
        {categories.map((cat) => (
          <section key={cat.slug}>
            <h2 className="mb-4 text-xl font-bold text-slate-900">
              {cat.icon} {cat.title}
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {calculators
                .filter((c) => c.category === cat.slug)
                .map((calc) => (
                  <Link
                    key={calc.slug}
                    href={`/calculators/${calc.slug}`}
                    className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:text-blue-600"
                  >
                    {calc.title}
                  </Link>
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
