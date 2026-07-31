"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatCurrency, toNum } from "@/lib/format";

export default function SipCalculator() {
  const [monthly, setMonthly] = useState("200");
  const [rate, setRate] = useState("12");
  const [years, setYears] = useState("15");

  const result = useMemo(() => {
    const m = toNum(monthly);
    const annualRate = toNum(rate) / 100;
    const n = toNum(years) * 12;
    const r = annualRate / 12;

    if (m <= 0 || n <= 0) return null;

    const futureValue = r === 0 ? m * n : m * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const investedAmount = m * n;
    const gains = futureValue - investedAmount;

    return { futureValue, investedAmount, gains };
  }, [monthly, rate, years]);

  return (
    <div className="space-y-6">
      <FieldGrid>
        <Field label="Monthly investment" value={monthly} onChange={setMonthly} prefix="$" />
        <Field label="Expected annual return" value={rate} onChange={setRate} suffix="%" />
        <Field label="Investment period" value={years} onChange={setYears} suffix="years" />
      </FieldGrid>

      {result ? (
        <ResultCard
          title="SIP / recurring investment projection"
          rows={[
            { label: "Estimated future value", value: formatCurrency(result.futureValue), emphasize: true },
            { label: "Total amount invested", value: formatCurrency(result.investedAmount) },
            { label: "Estimated gains", value: formatCurrency(result.gains) },
          ]}
        />
      ) : null}
    </div>
  );
}
