"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatCurrency, formatNumber, toNum } from "@/lib/format";

export default function FuelCostCalculator() {
  const [distance, setDistance] = useState("300");
  const [efficiency, setEfficiency] = useState("32");
  const [fuelPrice, setFuelPrice] = useState("3.5");

  const result = useMemo(() => {
    const d = toNum(distance);
    const mpg = toNum(efficiency);
    const price = toNum(fuelPrice);

    if (mpg <= 0) return null;

    const gallonsNeeded = d / mpg;
    const totalCost = gallonsNeeded * price;
    const costPerMile = totalCost / (d || 1);

    return { gallonsNeeded, totalCost, costPerMile };
  }, [distance, efficiency, fuelPrice]);

  return (
    <div className="space-y-6">
      <FieldGrid>
        <Field label="Trip distance" value={distance} onChange={setDistance} suffix="miles" />
        <Field label="Fuel efficiency" value={efficiency} onChange={setEfficiency} suffix="mpg" />
        <Field label="Fuel price" value={fuelPrice} onChange={setFuelPrice} prefix="$" suffix="/gallon" />
      </FieldGrid>

      {result ? (
        <ResultCard
          title="Estimated trip fuel cost"
          rows={[
            { label: "Total fuel cost", value: formatCurrency(result.totalCost), emphasize: true },
            { label: "Fuel needed", value: `${formatNumber(result.gallonsNeeded)} gallons` },
            { label: "Cost per mile", value: formatCurrency(result.costPerMile) },
          ]}
        />
      ) : (
        <p className="text-sm text-slate-500">Fuel efficiency must be greater than zero.</p>
      )}
    </div>
  );
}
