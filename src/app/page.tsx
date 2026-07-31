import Link from "next/link";
import type { Metadata } from "next";
import { categories } from "@/lib/calculators/categories";
import { calculators } from "@/lib/calculators/registry";
import { AdSlot } from "@/components/ads/AdSlot";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} - Free Online Calculators for Finance, Health, Math & More`,
  description: site.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="bg-slate-50">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Free Calculators for Every Part of Life
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            {site.name} gives you {calculators.length}+ fast, accurate, and free calculators
            covering finance, health, math, and everyday conversions. No sign-up, no downloads.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/${cat.slug}`}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-600"
              >
                {cat.icon} {cat.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <AdSlot variant="leaderboard" />
      </div>

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-6 sm:px-6">
        {categories.map((cat, idx) => {
          const items = calculators.filter((c) => c.category === cat.slug);
          return (
            <section key={cat.slug}>
              <div className="mb-5 flex items-baseline justify-between">
                <h2 className="text-2xl font-bold text-slate-900">
                  {cat.icon} {cat.title}
                </h2>
                <Link href={`/${cat.slug}`} className="text-sm font-medium text-blue-600 hover:underline">
                  View all →
                </Link>
              </div>
              <p className="mb-5 max-w-2xl text-sm text-slate-500">{cat.shortDescription}</p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((calc) => (
                  <Link
                    key={calc.slug}
                    href={`/calculators/${calc.slug}`}
                    className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
                  >
                    <h3 className="font-semibold text-slate-900 group-hover:text-blue-600">
                      {calc.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-500">{calc.description}</p>
                  </Link>
                ))}
              </div>
              {idx === 1 ? (
                <div className="mt-8">
                  <AdSlot variant="in-article" />
                </div>
              ) : null}
            </section>
          );
        })}
      </div>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <AdSlot variant="leaderboard" />
      </div>
    </div>
  );
}
