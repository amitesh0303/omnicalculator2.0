import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms and conditions governing your use of ${site.name}.`,
  alternates: { canonical: "/terms" },
};

const lastUpdated = "July 31, 2026";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-extrabold text-slate-900">Terms of Service</h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: {lastUpdated}</p>

      <div className="mt-8 space-y-8 text-slate-700">
        <section>
          <h2 className="text-xl font-bold text-slate-900">1. Acceptance of terms</h2>
          <p className="mt-2">
            By accessing or using {site.name} (the &quot;Site&quot;), you agree to be bound by
            these Terms of Service. If you do not agree to these terms, please do not use the
            Site.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">2. Use of the site</h2>
          <p className="mt-2">
            {site.name} provides free online calculators for general informational and
            educational purposes. You may use the Site for personal, non-commercial purposes.
            You agree not to misuse the Site, attempt to disrupt its operation, or use automated
            means to scrape or extract content without permission.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">3. No professional advice</h2>
          <p className="mt-2">
            Calculators on this Site produce estimates based on formulas you or the tool provide.
            They do not constitute financial, medical, legal, tax, or other professional advice.
            You should consult a qualified professional before making decisions based on any
            result from this Site. See our{" "}
            <Link href="/disclaimer" className="text-blue-600 hover:underline">disclaimer</Link> for
            more detail.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">4. Intellectual property</h2>
          <p className="mt-2">
            The design, text, graphics, and other content on this Site are the property of{" "}
            {site.name} or its licensors and are protected by copyright and other intellectual
            property laws, unless otherwise noted.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">5. Third-party advertising</h2>
          <p className="mt-2">
            This Site displays advertisements served by third parties, including Google AdSense.
            We are not responsible for the content of third-party advertisements. See our{" "}
            <Link href="/privacy-policy" className="text-blue-600 hover:underline">Privacy Policy</Link>{" "}
            for details on how advertising cookies are used.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">6. Limitation of liability</h2>
          <p className="mt-2">
            The Site and its calculators are provided &quot;as is&quot; without warranties of any
            kind, express or implied. To the fullest extent permitted by law, {site.name} shall
            not be liable for any damages arising from the use of, or inability to use, this
            Site or its calculators.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">7. Changes to these terms</h2>
          <p className="mt-2">
            We may revise these Terms of Service at any time. Continued use of the Site after
            changes are posted constitutes acceptance of the revised terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">8. Contact us</h2>
          <p className="mt-2">
            Questions about these terms? Visit our{" "}
            <Link href="/contact" className="text-blue-600 hover:underline">contact page</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
