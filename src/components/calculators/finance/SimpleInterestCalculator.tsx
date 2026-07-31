"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatCurrency, toNum } from "@/lib/format";

export default function SimpleInterestCalculator() {
  const [principal, setPrincipal] = useState("5000");
  const [rate, setRate] = useState("5");
  const [years, setYears] = useState("3");

  const result = useMemo(() => {
    const p = toNum(principal);
    const r = toNum(rate) / 100;
    const t = toNum(years);
    const interest = p * r * t;
    const total = p + interest;
    return { interest, total };
  }, [principal, rate, years]);

  return (
    <div className="space-y-6">
      <FieldGrid>
        <Field label="Principal amount" value={principal} onChange={setPrincipal} prefix="$" />
        <Field label="Annual interest rate" value={rate} onChange={setRate} suffix="%" />
        <Field label="Time period" value={years} onChange={setYears} suffix="years" />
      </FieldGrid>

      <ResultCard
        title="Simple interest result"
        rows={[
          { label: "Total interest", value: formatCurrency(result.interest), emphasize: true },
          { label: "Total amount (principal + interest)", value: formatCurrency(result.total) },
        ]}
      />
    </div>
  );
}
