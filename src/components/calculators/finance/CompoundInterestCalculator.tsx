"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid, SelectField } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatCurrency, toNum } from "@/lib/format";

const FREQUENCIES: Record<string, number> = {
  annually: 1,
  semiannually: 2,
  quarterly: 4,
  monthly: 12,
  daily: 365,
};

export default function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState("10000");
  const [rate, setRate] = useState("7");
  const [years, setYears] = useState("10");
  const [contribution, setContribution] = useState("100");
  const [frequency, setFrequency] = useState("monthly");

  const result = useMemo(() => {
    const p = toNum(principal);
    const r = toNum(rate) / 100;
    const t = toNum(years);
    const n = FREQUENCIES[frequency] ?? 12;
    const contributionPerPeriod = toNum(contribution);

    if (t <= 0) return null;

    const periods = n * t;
    const ratePerPeriod = r / n;

    let balance = p;
    let totalContributions = p;
    for (let i = 0; i < periods; i++) {
      balance = balance * (1 + ratePerPeriod) + contributionPerPeriod;
      totalContributions += contributionPerPeriod;
    }

    const totalInterest = balance - totalContributions;

    return { balance, totalContributions, totalInterest };
  }, [principal, rate, years, contribution, frequency]);

  return (
    <div className="space-y-6">
      <FieldGrid>
        <Field label="Initial deposit" value={principal} onChange={setPrincipal} prefix="$" />
        <Field label="Annual interest rate" value={rate} onChange={setRate} suffix="%" />
        <Field label="Investment length" value={years} onChange={setYears} suffix="years" />
        <Field
          label="Regular contribution"
          value={contribution}
          onChange={setContribution}
          prefix="$"
          help="Added at each compounding period"
        />
        <SelectField
          label="Compounding frequency"
          value={frequency}
          onChange={setFrequency}
          options={[
            { value: "annually", label: "Annually" },
            { value: "semiannually", label: "Semi-annually" },
            { value: "quarterly", label: "Quarterly" },
            { value: "monthly", label: "Monthly" },
            { value: "daily", label: "Daily" },
          ]}
        />
      </FieldGrid>

      {result ? (
        <ResultCard
          title="Future value"
          rows={[
            { label: "Ending balance", value: formatCurrency(result.balance), emphasize: true },
            { label: "Total contributions", value: formatCurrency(result.totalContributions) },
            { label: "Total interest earned", value: formatCurrency(result.totalInterest) },
          ]}
        />
      ) : null}
    </div>
  );
}
