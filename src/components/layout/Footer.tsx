import Link from "next/link";
import { categories } from "@/lib/calculators/categories";
import { calculators } from "@/lib/calculators/registry";
import { site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-4">
        <div>
          <div className="mb-2 text-lg font-bold text-slate-900">{site.name}</div>
          <p className="text-sm text-slate-500">{site.tagline}</p>
        </div>
        {categories.map((cat) => (
          <div key={cat.slug}>
            <h4 className="mb-3 text-sm font-semibold text-slate-900">{cat.title}</h4>
            <ul className="space-y-2">
              {calculators
                .filter((c) => c.category === cat.slug)
                .slice(0, 6)
                .map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/calculators/${c.slug}`}
                      className="text-sm text-slate-500 hover:text-blue-600"
                    >
                      {c.title}
                    </Link>
                  </li>
                ))}
              <li>
                <Link
                  href={`/${cat.slug}`}
                  className="text-sm font-medium text-blue-600 hover:underline"
                >
                  View all →
                </Link>
              </li>
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-200 px-4 py-6 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-slate-500 sm:flex-row">
          <p>© {year} {site.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/about" className="hover:text-blue-600">About</Link>
            <Link href="/contact" className="hover:text-blue-600">Contact</Link>
            <Link href="/privacy-policy" className="hover:text-blue-600">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-blue-600">Terms of Service</Link>
            <Link href="/disclaimer" className="hover:text-blue-600">Disclaimer</Link>
          </div>
        </div>
        <p className="mx-auto mt-4 max-w-6xl text-xs text-slate-400">
          Disclaimer: {site.name} provides calculators for general informational and educational
          purposes only. Results are estimates and should not be treated as financial, medical,
          legal, or professional advice. Always consult a qualified professional for decisions
          that affect your health, finances, or legal standing.
        </p>
      </div>
    </footer>
  );
}
