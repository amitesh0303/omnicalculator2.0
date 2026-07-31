"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatCurrency, formatNumber, toNum } from "@/lib/format";

export default function BreakEvenCalculator() {
  const [fixedCosts, setFixedCosts] = useState("10000");
  const [pricePerUnit, setPricePerUnit] = useState("50");
  const [variableCostPerUnit, setVariableCostPerUnit] = useState("30");

  const result = useMemo(() => {
    const fc = toNum(fixedCosts);
    const price = toNum(pricePerUnit);
    const vc = toNum(variableCostPerUnit);

    const contributionMargin = price - vc;
    if (contributionMargin <= 0) return null;

    const breakEvenUnits = fc / contributionMargin;
    const breakEvenRevenue = breakEvenUnits * price;
    const marginPercent = (contributionMargin / price) * 100;

    return { breakEvenUnits, breakEvenRevenue, contributionMargin, marginPercent };
  }, [fixedCosts, pricePerUnit, variableCostPerUnit]);

  return (
    <div className="space-y-6">
      <FieldGrid>
        <Field label="Fixed costs" value={fixedCosts} onChange={setFixedCosts} prefix="$" help="Total fixed costs (rent, salaries, etc.)" />
        <Field label="Price per unit" value={pricePerUnit} onChange={setPricePerUnit} prefix="$" />
        <Field label="Variable cost per unit" value={variableCostPerUnit} onChange={setVariableCostPerUnit} prefix="$" />
      </FieldGrid>

      {result ? (
        <ResultCard
          title="Break-even analysis"
          rows={[
            { label: "Break-even point (units)", value: formatNumber(result.breakEvenUnits, 0), emphasize: true },
            { label: "Break-even revenue", value: formatCurrency(result.breakEvenRevenue) },
            { label: "Contribution margin per unit", value: formatCurrency(result.contributionMargin) },
            { label: "Contribution margin %", value: `${formatNumber(result.marginPercent)}%` },
          ]}
        />
      ) : (
        <p className="text-sm text-slate-500">Price per unit must exceed variable cost per unit.</p>
      )}
    </div>
  );
}
