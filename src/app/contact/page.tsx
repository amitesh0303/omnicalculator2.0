import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with the ${site.name} team with questions, feedback, or calculator suggestions.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-extrabold text-slate-900">Contact Us</h1>
      <div className="mt-6 space-y-5 text-slate-700">
        <p>
          We&apos;d love to hear from you &mdash; whether it&apos;s a bug report, a suggestion
          for a new calculator, or general feedback about {site.name}.
        </p>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h2 className="font-semibold text-slate-900">Email</h2>
          <p className="mt-1">
            <a href="mailto:support@omnicalculator.example.com" className="text-blue-600 hover:underline">
              support@omnicalculator.example.com
            </a>
          </p>
          <p className="mt-3 text-sm text-slate-500">
            Replace this placeholder address with your real support email before launch.
          </p>
        </div>
        <p>
          We aim to respond to all inquiries within 2-3 business days. For calculator accuracy
          concerns, please include the calculator name and the input values you used so we can
          investigate quickly.
        </p>
      </div>
    </div>
  );
}
