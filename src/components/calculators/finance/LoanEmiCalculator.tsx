"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatCurrency, formatNumber, toNum } from "@/lib/format";

export default function LoanEmiCalculator() {
  const [principal, setPrincipal] = useState("250000");
  const [rate, setRate] = useState("6.5");
  const [years, setYears] = useState("30");

  const result = useMemo(() => {
    const p = toNum(principal);
    const annualRate = toNum(rate);
    const n = toNum(years) * 12;
    const r = annualRate / 100 / 12;

    if (p <= 0 || n <= 0) return null;

    let emi: number;
    if (r === 0) {
      emi = p / n;
    } else {
      emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    }
    const totalPayment = emi * n;
    const totalInterest = totalPayment - p;

    return { emi, totalPayment, totalInterest };
  }, [principal, rate, years]);

  return (
    <div className="space-y-6">
      <FieldGrid>
        <Field label="Loan amount" value={principal} onChange={setPrincipal} prefix="$" />
        <Field label="Annual interest rate" value={rate} onChange={setRate} suffix="%" />
        <Field label="Loan term" value={years} onChange={setYears} suffix="years" />
      </FieldGrid>

      {result ? (
        <ResultCard
          title="Your loan summary"
          rows={[
            { label: "Monthly payment (EMI)", value: formatCurrency(result.emi), emphasize: true },
            { label: "Total interest paid", value: formatCurrency(result.totalInterest) },
            { label: "Total of all payments", value: formatCurrency(result.totalPayment) },
            { label: "Number of payments", value: formatNumber(toNum(years) * 12, 0) },
          ]}
        />
      ) : null}
    </div>
  );
}
