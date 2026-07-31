import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Read the ${site.name} privacy policy, including how we use cookies and third-party advertising services like Google AdSense.`,
  alternates: { canonical: "/privacy-policy" },
};

const lastUpdated = "July 31, 2026";

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-extrabold text-slate-900">Privacy Policy</h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: {lastUpdated}</p>

      <div className="mt-8 space-y-8 text-slate-700">
        <section>
          <h2 className="text-xl font-bold text-slate-900">1. Introduction</h2>
          <p className="mt-2">
            This Privacy Policy explains how {site.name} (&quot;we&quot;, &quot;us&quot;, or
            &quot;our&quot;) collects, uses, and discloses information when you visit our
            website. By using {site.name}, you agree to the collection and use of information in
            accordance with this policy.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">2. Information we collect</h2>
          <p className="mt-2">
            Our calculators run entirely in your browser. Input values you enter into a
            calculator (such as loan amounts, height, or weight) are processed locally on your
            device and are <strong>not</strong> transmitted to or stored on our servers.
          </p>
          <p className="mt-2">
            Like most websites, we may automatically collect certain non-personal information
            through cookies and similar technologies, including your IP address, browser type,
            device type, pages visited, and time spent on the site, for analytics and advertising
            purposes as described below.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">3. Cookies and third-party advertising</h2>
          <p className="mt-2">
            We use third-party advertising companies, including Google, to serve ads when you
            visit our website. These companies may use cookies and web beacons (including the
            DoubleClick DART cookie) to serve ads based on your prior visits to this and other
            websites.
          </p>
          <p className="mt-2">
            Google&apos;s use of advertising cookies enables it and its partners to serve ads to
            you based on your visit to this site and/or other sites on the Internet. You may opt
            out of personalized advertising by visiting{" "}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Google Ads Settings
            </a>
            . Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s
            prior visits to this website or other websites. For more information about how Google
            uses data, visit{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              How Google uses information from sites that use our services
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">4. Analytics</h2>
          <p className="mt-2">
            We may use analytics services (such as Google Analytics) to understand how visitors
            use our site. These services may collect information such as how often you visit the
            site, what pages you view, and what other sites you used prior to visiting.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">5. Your rights (GDPR &amp; CCPA)</h2>
          <p className="mt-2">
            Depending on your location, you may have rights under the General Data Protection
            Regulation (GDPR) or the California Consumer Privacy Act (CCPA), including the right
            to access, correct, or delete personal information we may hold about you, and the
            right to opt out of the sale of personal information. To exercise these rights,
            please contact us using the details on our{" "}
            <Link href="/contact" className="text-blue-600 hover:underline">contact page</Link>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">6. Children&apos;s privacy</h2>
          <p className="mt-2">
            Our site is not directed at children under 13, and we do not knowingly collect
            personal information from children under 13.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">7. Changes to this policy</h2>
          <p className="mt-2">
            We may update this Privacy Policy from time to time. Any changes will be posted on
            this page with an updated revision date.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900">8. Contact us</h2>
          <p className="mt-2">
            If you have questions about this Privacy Policy, please visit our{" "}
            <Link href="/contact" className="text-blue-600 hover:underline">contact page</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
