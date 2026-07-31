"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatCurrency, toNum } from "@/lib/format";

export default function TipCalculator() {
  const [bill, setBill] = useState("60");
  const [tipPercent, setTipPercent] = useState("18");
  const [people, setPeople] = useState("2");

  const result = useMemo(() => {
    const b = toNum(bill);
    const tip = toNum(tipPercent) / 100;
    const n = Math.max(toNum(people), 1);

    const tipAmount = b * tip;
    const total = b + tipAmount;
    const perPerson = total / n;
    const tipPerPerson = tipAmount / n;

    return { tipAmount, total, perPerson, tipPerPerson };
  }, [bill, tipPercent, people]);

  return (
    <div className="space-y-6">
      <FieldGrid>
        <Field label="Bill amount" value={bill} onChange={setBill} prefix="$" />
        <Field label="Tip percentage" value={tipPercent} onChange={setTipPercent} suffix="%" />
        <Field label="Number of people" value={people} onChange={setPeople} step="1" min={1} />
      </FieldGrid>

      <ResultCard
        title="Split the bill"
        rows={[
          { label: "Total per person", value: formatCurrency(result.perPerson), emphasize: true },
          { label: "Tip amount", value: formatCurrency(result.tipAmount) },
          { label: "Tip per person", value: formatCurrency(result.tipPerPerson) },
          { label: "Total bill (with tip)", value: formatCurrency(result.total) },
        ]}
      />
    </div>
  );
}
