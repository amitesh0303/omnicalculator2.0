"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatCurrency, formatNumber, toNum } from "@/lib/format";

export default function ElectricityBillCalculator() {
  const [watts, setWatts] = useState("1000");
  const [hoursPerDay, setHoursPerDay] = useState("8");
  const [days, setDays] = useState("30");
  const [costPerKwh, setCostPerKwh] = useState("0.12");

  const result = useMemo(() => {
    const w = toNum(watts);
    const h = toNum(hoursPerDay);
    const d = toNum(days);
    const rate = toNum(costPerKwh);

    const totalKwh = (w * h * d) / 1000;
    const totalCost = totalKwh * rate;
    const dailyCost = totalCost / (d || 1);
    const monthlyCost = dailyCost * 30;

    return { totalKwh, totalCost, dailyCost, monthlyCost };
  }, [watts, hoursPerDay, days, costPerKwh]);

  return (
    <div className="space-y-6">
      <FieldGrid>
        <Field label="Appliance wattage" value={watts} onChange={setWatts} suffix="W" />
        <Field label="Usage per day" value={hoursPerDay} onChange={setHoursPerDay} suffix="hours" />
        <Field label="Number of days" value={days} onChange={setDays} suffix="days" />
        <Field label="Electricity rate" value={costPerKwh} onChange={setCostPerKwh} prefix="$" suffix="/kWh" />
      </FieldGrid>

      <ResultCard
        title="Electricity cost estimate"
        rows={[
          { label: "Total cost", value: formatCurrency(result.totalCost), emphasize: true },
          { label: "Total energy used", value: `${formatNumber(result.totalKwh)} kWh` },
          { label: "Daily cost", value: formatCurrency(result.dailyCost) },
          { label: "Monthly cost (30 days)", value: formatCurrency(result.monthlyCost) },
        ]}
      />
    </div>
  );
}
