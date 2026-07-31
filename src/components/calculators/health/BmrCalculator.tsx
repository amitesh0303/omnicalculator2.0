"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid, SelectField } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber, toNum } from "@/lib/format";

export default function BmrCalculator() {
  const [gender, setGender] = useState("female");
  const [age, setAge] = useState("30");
  const [heightCm, setHeightCm] = useState("165");
  const [weightKg, setWeightKg] = useState("65");
  const [activity, setActivity] = useState("1.2");

  const result = useMemo(() => {
    const a = toNum(age);
    const h = toNum(heightCm);
    const w = toNum(weightKg);
    const activityFactor = toNum(activity);

    if (a <= 0 || h <= 0 || w <= 0) return null;

    // Mifflin-St Jeor Equation
    const bmr =
      gender === "male"
        ? 10 * w + 6.25 * h - 5 * a + 5
        : 10 * w + 6.25 * h - 5 * a - 161;

    const tdee = bmr * activityFactor;

    return { bmr, tdee };
  }, [gender, age, heightCm, weightKg, activity]);

  return (
    <div className="space-y-6">
      <FieldGrid>
        <SelectField
          label="Sex"
          value={gender}
          onChange={setGender}
          options={[
            { value: "female", label: "Female" },
            { value: "male", label: "Male" },
          ]}
        />
        <Field label="Age" value={age} onChange={setAge} suffix="years" />
        <Field label="Height" value={heightCm} onChange={setHeightCm} suffix="cm" />
        <Field label="Weight" value={weightKg} onChange={setWeightKg} suffix="kg" />
        <SelectField
          label="Activity level"
          value={activity}
          onChange={setActivity}
          options={[
            { value: "1.2", label: "Sedentary (little/no exercise)" },
            { value: "1.375", label: "Light exercise (1-3 days/week)" },
            { value: "1.55", label: "Moderate exercise (3-5 days/week)" },
            { value: "1.725", label: "Heavy exercise (6-7 days/week)" },
            { value: "1.9", label: "Athlete (2x/day training)" },
          ]}
        />
      </FieldGrid>

      {result ? (
        <ResultCard
          title="Daily calorie needs"
          rows={[
            { label: "Maintenance calories (TDEE)", value: `${formatNumber(result.tdee, 0)} kcal/day`, emphasize: true },
            { label: "Base metabolic rate (BMR)", value: `${formatNumber(result.bmr, 0)} kcal/day` },
          ]}
        />
      ) : null}
    </div>
  );
}
