"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatCurrency, formatNumber, toNum } from "@/lib/format";

export default function RoiCalculator() {
  const [initial, setInitial] = useState("10000");
  const [final, setFinalValue] = useState("14500");
  const [years, setYears] = useState("3");

  const result = useMemo(() => {
    const i = toNum(initial);
    const f = toNum(final);
    const t = toNum(years);

    if (i <= 0) return null;

    const netProfit = f - i;
    const roi = (netProfit / i) * 100;
    const annualizedRoi = t > 0 ? (Math.pow(f / i, 1 / t) - 1) * 100 : null;

    return { netProfit, roi, annualizedRoi };
  }, [initial, final, years]);

  return (
    <div className="space-y-6">
      <FieldGrid>
        <Field label="Initial investment" value={initial} onChange={setInitial} prefix="$" />
        <Field label="Final value" value={final} onChange={setFinalValue} prefix="$" />
        <Field label="Holding period" value={years} onChange={setYears} suffix="years" />
      </FieldGrid>

      {result ? (
        <ResultCard
          title="Return on investment"
          rows={[
            { label: "ROI", value: `${formatNumber(result.roi)}%`, emphasize: true },
            { label: "Net profit", value: formatCurrency(result.netProfit) },
            {
              label: "Annualized ROI (CAGR)",
              value: result.annualizedRoi !== null ? `${formatNumber(result.annualizedRoi)}%` : "-",
            },
          ]}
        />
      ) : null}
    </div>
  );
}
