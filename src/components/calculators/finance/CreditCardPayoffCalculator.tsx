"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatCurrency, toNum } from "@/lib/format";

export default function CreditCardPayoffCalculator() {
  const [balance, setBalance] = useState("5000");
  const [apr, setApr] = useState("22");
  const [monthlyPayment, setMonthlyPayment] = useState("150");

  const result = useMemo(() => {
    let b = toNum(balance);
    const r = toNum(apr) / 100 / 12;
    const payment = toNum(monthlyPayment);

    if (b <= 0 || payment <= 0) return null;
    if (payment <= b * r) return { payoff: "never" as const };

    let months = 0;
    let totalInterest = 0;
    const maxMonths = 600;

    while (b > 0 && months < maxMonths) {
      const interest = b * r;
      totalInterest += interest;
      b = b + interest - payment;
      months++;
    }

    if (months >= maxMonths) return { payoff: "never" as const };

    const years = Math.floor(months / 12);
    const remainderMonths = months % 12;
    const totalPaid = toNum(balance) + totalInterest;

    return { payoff: "possible" as const, months, years, remainderMonths, totalInterest, totalPaid };
  }, [balance, apr, monthlyPayment]);

  return (
    <div className="space-y-6">
      <FieldGrid>
        <Field label="Credit card balance" value={balance} onChange={setBalance} prefix="$" />
        <Field label="Annual interest rate (APR)" value={apr} onChange={setApr} suffix="%" />
        <Field label="Monthly payment" value={monthlyPayment} onChange={setMonthlyPayment} prefix="$" />
      </FieldGrid>

      {result === null ? null : result.payoff === "never" ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-5">
          <p className="font-semibold text-red-700">Your monthly payment is too low to ever pay off this balance. Increase your payment above the monthly interest charge.</p>
        </div>
      ) : (
        <ResultCard
          title="Payoff timeline"
          rows={[
            { label: "Time to pay off", value: `${result.years}y ${result.remainderMonths}m (${result.months} months)`, emphasize: true },
            { label: "Total interest paid", value: formatCurrency(result.totalInterest) },
            { label: "Total amount paid", value: formatCurrency(result.totalPaid) },
          ]}
        />
      )}
    </div>
  );
}
