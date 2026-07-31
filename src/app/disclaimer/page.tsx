import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `Important disclaimer information about the accuracy and intended use of ${site.name} calculators.`,
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-extrabold text-slate-900">Disclaimer</h1>

      <div className="mt-8 space-y-8 text-slate-700">
        <section>
          <h2 className="text-xl font-bold text-slate-900">General information only</h2>
          <p className="mt-2">
            All calculators, content, and tools on {site.name} are provided for general
            informational and educational purposes only. They are not intended to be a
            substitute for professional advice of any kind.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">Financial calculators</h2>
          <p className="mt-2">
            Our finance calculators (loan, mortgage, compound interest, SIP, ROI, salary, etc.)
            produce estimates based on the numbers you enter and simplified assumptions (such as
            a constant interest rate). Actual loan terms, investment returns, and tax
            calculations depend on many factors not captured here. Always consult a licensed
            financial advisor, accountant, or your lender before making financial decisions.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">Health calculators</h2>
          <p className="mt-2">
            Our health calculators (BMI, BMR, calorie, body fat, ideal weight, pregnancy due
            date, etc.) provide general estimates using published formulas and should not be
            used to diagnose, treat, or manage any medical condition. Always consult a physician,
            registered dietitian, or other qualified healthcare provider regarding your health,
            diet, fitness, or pregnancy.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">Accuracy of results</h2>
          <p className="mt-2">
            While we strive to implement each calculator&apos;s formula correctly, we make no
            warranties about the completeness, reliability, or accuracy of any result. Any action
            you take based on the information from this Site is strictly at your own risk.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">External links and ads</h2>
          <p className="mt-2">
            This Site may display third-party advertisements. We do not endorse and are not
            responsible for the content, accuracy, or opinions expressed in third-party ads or
            linked websites.
          </p>
        </section>

        <p className="text-sm text-slate-500">
          If you have questions about this disclaimer, please visit our{" "}
          <Link href="/contact" className="text-blue-600 hover:underline">contact page</Link>.
        </p>
      </div>
    </div>
  );
}
