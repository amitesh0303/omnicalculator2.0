"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatCurrency, formatNumber, toNum } from "@/lib/format";

export default function RetirementCalculator() {
  const [currentAge, setCurrentAge] = useState("30");
  const [retireAge, setRetireAge] = useState("65");
  const [currentSavings, setCurrentSavings] = useState("50000");
  const [monthlyContribution, setMonthlyContribution] = useState("500");
  const [annualReturn, setAnnualReturn] = useState("7");
  const [withdrawalRate, setWithdrawalRate] = useState("4");

  const result = useMemo(() => {
    const yearsToRetire = toNum(retireAge) - toNum(currentAge);
    if (yearsToRetire <= 0) return null;

    const p = toNum(currentSavings);
    const monthly = toNum(monthlyContribution);
    const r = toNum(annualReturn) / 100 / 12;
    const n = yearsToRetire * 12;

    let balance = p;
    for (let i = 0; i < n; i++) {
      balance = balance * (1 + r) + monthly;
    }

    const annualIncome = balance * (toNum(withdrawalRate) / 100);
    const monthlyIncome = annualIncome / 12;

    return { balance, annualIncome, monthlyIncome, yearsToRetire };
  }, [currentAge, retireAge, currentSavings, monthlyContribution, annualReturn, withdrawalRate]);

  return (
    <div className="space-y-6">
      <FieldGrid>
        <Field label="Current age" value={currentAge} onChange={setCurrentAge} suffix="years" />
        <Field label="Retirement age" value={retireAge} onChange={setRetireAge} suffix="years" />
        <Field label="Current savings" value={currentSavings} onChange={setCurrentSavings} prefix="$" />
        <Field label="Monthly contribution" value={monthlyContribution} onChange={setMonthlyContribution} prefix="$" />
        <Field label="Expected annual return" value={annualReturn} onChange={setAnnualReturn} suffix="%" />
        <Field label="Safe withdrawal rate" value={withdrawalRate} onChange={setWithdrawalRate} suffix="%" help="Typically 3-4%" />
      </FieldGrid>

      {result ? (
        <ResultCard
          title="Retirement projection"
          rows={[
            { label: "Nest egg at retirement", value: formatCurrency(result.balance), emphasize: true },
            { label: "Estimated annual income", value: formatCurrency(result.annualIncome) },
            { label: "Estimated monthly income", value: formatCurrency(result.monthlyIncome) },
            { label: "Years until retirement", value: formatNumber(result.yearsToRetire, 0) },
          ]}
        />
      ) : (
        <p className="text-sm text-slate-500">Retirement age must be greater than current age.</p>
      )}
    </div>
  );
}
