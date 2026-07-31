"use client";

import { useMemo, useState } from "react";
import { Field, SelectField } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber, toNum } from "@/lib/format";

// Approximate reference rates relative to USD. These are illustrative starting points —
// exchange rates fluctuate constantly, so users should confirm live rates with their bank
// or a financial data provider before making decisions.
const RATES_TO_USD: Record<string, number> = {
  USD: 1,
  EUR: 1.08,
  GBP: 1.27,
  JPY: 0.0064,
  INR: 0.012,
  CAD: 0.73,
  AUD: 0.66,
  CNY: 0.14,
  CHF: 1.12,
  MXN: 0.058,
};

const CURRENCY_LABELS: Record<string, string> = {
  USD: "US Dollar (USD)",
  EUR: "Euro (EUR)",
  GBP: "British Pound (GBP)",
  JPY: "Japanese Yen (JPY)",
  INR: "Indian Rupee (INR)",
  CAD: "Canadian Dollar (CAD)",
  AUD: "Australian Dollar (AUD)",
  CNY: "Chinese Yuan (CNY)",
  CHF: "Swiss Franc (CHF)",
  MXN: "Mexican Peso (MXN)",
};

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const [customRate, setCustomRate] = useState("");

  const options = Object.keys(RATES_TO_USD).map((code) => ({
    value: code,
    label: CURRENCY_LABELS[code],
  }));

  const effectiveRate = useMemo(() => {
    if (customRate && toNum(customRate) > 0) return toNum(customRate);
    const usdFrom = RATES_TO_USD[from] ?? 1;
    const usdTo = RATES_TO_USD[to] ?? 1;
    return usdFrom / usdTo;
  }, [from, to, customRate]);

  const converted = toNum(amount) * effectiveRate;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:items-end">
        <Field label="Amount" value={amount} onChange={setAmount} />
        <SelectField label="From" value={from} onChange={setFrom} options={options} />
        <SelectField label="To" value={to} onChange={setTo} options={options} />
      </div>

      <Field
        label="Custom exchange rate (optional)"
        value={customRate}
        onChange={setCustomRate}
        placeholder={`e.g. ${formatNumber(effectiveRate, 4)}`}
        help="Leave blank to use the built-in reference rate, or enter today's real rate for an accurate result."
      />

      <ResultCard
        rows={[
          {
            label: `${formatNumber(toNum(amount))} ${from} =`,
            value: `${formatNumber(converted, 2)} ${to}`,
            emphasize: true,
          },
          { label: "Rate used", value: `1 ${from} = ${formatNumber(effectiveRate, 6)} ${to}` },
        ]}
      />
      <p className="text-xs text-slate-500">
        Reference rates are approximate and for illustration only — they are not updated in
        real time. Enter a custom rate for precise, up-to-date conversions.
      </p>
    </div>
  );
}
