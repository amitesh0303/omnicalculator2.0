import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { calculators, getCalculator } from "@/lib/calculators/registry";
import { getCategory } from "@/lib/calculators/categories";
import { AdSlot } from "@/components/ads/AdSlot";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return calculators.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const calc = getCalculator(slug);
  if (!calc) return {};

  return {
    title: calc.seoTitle,
    description: calc.description,
    keywords: calc.keywords,
    alternates: { canonical: `/calculators/${calc.slug}` },
    openGraph: {
      title: calc.seoTitle,
      description: calc.description,
      url: `${site.url}/calculators/${calc.slug}`,
    },
  };
}

export default async function CalculatorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const calc = getCalculator(slug);
  if (!calc) notFound();

  const category = getCategory(calc.category);
  const related = calculators.filter((c) => c.category === calc.category && c.slug !== calc.slug).slice(0, 4);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: calc.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const Calculator = calc.Component;

  return (
    <div className="bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <nav className="text-sm text-slate-500">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          {" / "}
          {category ? (
            <>
              <Link href={`/${category.slug}`} className="hover:text-blue-600">{category.title}</Link>
              {" / "}
            </>
          ) : null}
          <span className="text-slate-700">{calc.title}</span>
        </nav>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 pb-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="space-y-10">
          <header>
            <h1 className="text-3xl font-extrabold text-slate-900">{calc.title}</h1>
            <p className="mt-2 max-w-2xl text-slate-600">{calc.description}</p>
          </header>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <Calculator />
          </section>

          <AdSlot variant="in-article" />

          <section>
            <h2 className="mb-3 text-xl font-bold text-slate-900">How to use this calculator</h2>
            <ol className="list-decimal space-y-2 pl-5 text-slate-700">
              {calc.howTo.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-slate-900">Formula</h2>
            <div className="space-y-1.5 rounded-xl bg-slate-100 p-4 font-mono text-sm text-slate-700">
              {calc.formula.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-bold text-slate-900">Frequently asked questions</h2>
            <div className="space-y-4">
              {calc.faq.map((item, i) => (
                <div key={i} className="rounded-xl border border-slate-200 bg-white p-4">
                  <h3 className="font-semibold text-slate-900">{item.q}</h3>
                  <p className="mt-1.5 text-sm text-slate-600">{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          <p className="text-xs text-slate-400">
            This tool is provided for general informational and educational purposes only and
            does not constitute financial, medical, or legal advice. See our{" "}
            <Link href="/disclaimer" className="underline hover:text-blue-500">disclaimer</Link>{" "}
            for details.
          </p>
        </div>

        <aside className="space-y-6">
          <AdSlot variant="sidebar" />

          {related.length > 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <h3 className="mb-3 text-sm font-semibold text-slate-900">
                Related {category?.title} calculators
              </h3>
              <ul className="space-y-2">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/calculators/${r.slug}`}
                      className="text-sm text-blue-600 hover:underline"
                    >
                      {r.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
