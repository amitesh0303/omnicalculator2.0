import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { calculators } from "@/lib/calculators/registry";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${site.name}, our mission, and the free calculators we provide.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-extrabold text-slate-900">About {site.name}</h1>

      <div className="mt-6 space-y-5 text-slate-700">
        <p>
          {site.name} was built with a simple goal: give anyone, anywhere, free and instant
          access to accurate, easy-to-use calculators for the everyday decisions that matter —
          from managing money and understanding health metrics to solving math problems and
          converting units.
        </p>
        <p>
          We currently offer {calculators.length}+ calculators across four categories: Finance
          &amp; Money, Health &amp; Fitness, Math &amp; Statistics, and Everyday &amp; Conversions.
          Every calculator is designed to be fast, mobile-friendly, and free to use with no
          sign-up required.
        </p>
        <h2 className="text-xl font-bold text-slate-900">Our approach</h2>
        <p>
          Each calculator on this site uses well-established, publicly documented formulas
          (such as the Mifflin-St Jeor equation for metabolic rate, or standard amortization
          formulas for loans). We link to the underlying formula and explain how to use each
          tool directly on its page, so you can understand — not just use — the result.
        </p>
        <h2 className="text-xl font-bold text-slate-900">A note on accuracy</h2>
        <p>
          While we take care to implement formulas correctly, our calculators provide estimates
          for general informational and educational purposes. They are not a substitute for
          professional financial, medical, or legal advice. Please see our{" "}
          <Link href="/disclaimer" className="text-blue-600 hover:underline">disclaimer</Link> for
          more information.
        </p>
        <h2 className="text-xl font-bold text-slate-900">Contact us</h2>
        <p>
          Have feedback, found a bug, or want to suggest a new calculator? Visit our{" "}
          <Link href="/contact" className="text-blue-600 hover:underline">contact page</Link>{" "}
          &mdash; we&apos;d love to hear from you.
        </p>
      </div>
    </div>
  );
}
