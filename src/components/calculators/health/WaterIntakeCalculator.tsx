"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid, SelectField } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber, toNum } from "@/lib/format";

export default function WaterIntakeCalculator() {
  const [weight, setWeight] = useState("70");
  const [activity, setActivity] = useState("moderate");
  const [climate, setClimate] = useState("temperate");

  const result = useMemo(() => {
    const w = toNum(weight);
    if (w <= 0) return null;

    // Base: 35ml per kg of body weight
    let base = w * 35;

    // Activity multiplier
    const activityMultipliers: Record<string, number> = {
      sedentary: 0.9,
      light: 1.0,
      moderate: 1.1,
      heavy: 1.3,
      athlete: 1.5,
    };
    base *= activityMultipliers[activity] ?? 1;

    // Climate adjustment
    const climateMultipliers: Record<string, number> = {
      cold: 0.9,
      temperate: 1.0,
      hot: 1.2,
      "hot-humid": 1.3,
    };
    base *= climateMultipliers[climate] ?? 1;

    const liters = base / 1000;
    const cups = liters * 4.227; // 1 liter ≈ 4.227 US cups
    const ounces = liters * 33.814;

    return { liters, cups, ounces, ml: base };
  }, [weight, activity, climate]);

  return (
    <div className="space-y-6">
      <FieldGrid>
        <Field label="Body weight" value={weight} onChange={setWeight} suffix="kg" />
        <SelectField
          label="Activity level"
          value={activity}
          onChange={setActivity}
          options={[
            { value: "sedentary", label: "Sedentary (desk job)" },
            { value: "light", label: "Lightly active" },
            { value: "moderate", label: "Moderately active" },
            { value: "heavy", label: "Very active" },
            { value: "athlete", label: "Athlete / intense training" },
          ]}
        />
        <SelectField
          label="Climate"
          value={climate}
          onChange={setClimate}
          options={[
            { value: "cold", label: "Cold" },
            { value: "temperate", label: "Temperate" },
            { value: "hot", label: "Hot & dry" },
            { value: "hot-humid", label: "Hot & humid" },
          ]}
        />
      </FieldGrid>

      {result ? (
        <ResultCard
          title="Recommended daily water intake"
          rows={[
            { label: "Liters per day", value: `${formatNumber(result.liters, 1)} L`, emphasize: true },
            { label: "Cups per day", value: `${formatNumber(result.cups, 0)} cups` },
            { label: "Fluid ounces per day", value: `${formatNumber(result.ounces, 0)} fl oz` },
          ]}
        />
      ) : null}
      <p className="text-xs text-slate-500">
        This is a general estimate. Individual needs vary based on health conditions, medications, and other factors. Consult a healthcare provider for personalized advice.
      </p>
    </div>
  );
}
