import Link from "next/link";
import { categories } from "@/lib/calculators/categories";
import { site } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-600 text-white">
            Ω
          </span>
          {site.name}
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/${cat.slug}`}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-600"
            >
              {cat.title}
            </Link>
          ))}
        </nav>
        <Link
          href="/calculators"
          className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          All Calculators
        </Link>
      </div>
      <nav className="flex gap-4 overflow-x-auto border-t border-slate-100 px-4 py-2 text-sm md:hidden">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/${cat.slug}`}
            className="whitespace-nowrap font-medium text-slate-600 hover:text-blue-600"
          >
            {cat.title}
          </Link>
        ))}
      </nav>
    </header>
  );
}
