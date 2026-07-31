"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatCurrency, formatNumber, toNum } from "@/lib/format";

export default function InflationCalculator() {
  const [amount, setAmount] = useState("1000");
  const [rate, setRate] = useState("3");
  const [years, setYears] = useState("10");

  const result = useMemo(() => {
    const a = toNum(amount);
    const r = toNum(rate) / 100;
    const t = toNum(years);
    if (t <= 0) return null;

    const futureValue = a * Math.pow(1 + r, t);
    const purchasingPower = a / Math.pow(1 + r, t);
    const totalInflation = (Math.pow(1 + r, t) - 1) * 100;

    return { futureValue, purchasingPower, totalInflation };
  }, [amount, rate, years]);

  return (
    <div className="space-y-6">
      <FieldGrid>
        <Field label="Current amount" value={amount} onChange={setAmount} prefix="$" />
        <Field label="Annual inflation rate" value={rate} onChange={setRate} suffix="%" />
        <Field label="Number of years" value={years} onChange={setYears} suffix="years" />
      </FieldGrid>

      {result ? (
        <ResultCard
          title="Inflation impact"
          rows={[
            { label: `Cost of $${amount} item in ${years} years`, value: formatCurrency(result.futureValue), emphasize: true },
            { label: `Today's $${amount} will feel like`, value: formatCurrency(result.purchasingPower) },
            { label: "Cumulative inflation over period", value: `${formatNumber(result.totalInflation)}%` },
          ]}
        />
      ) : null}
    </div>
  );
}
