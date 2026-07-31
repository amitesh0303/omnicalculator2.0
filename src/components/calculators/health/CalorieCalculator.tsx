"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid, SelectField } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber, toNum } from "@/lib/format";

export default function CalorieCalculator() {
  const [gender, setGender] = useState("female");
  const [age, setAge] = useState("30");
  const [heightCm, setHeightCm] = useState("165");
  const [weightKg, setWeightKg] = useState("65");
  const [activity, setActivity] = useState("1.375");
  const [goal, setGoal] = useState("maintain");

  const result = useMemo(() => {
    const a = toNum(age);
    const h = toNum(heightCm);
    const w = toNum(weightKg);
    const activityFactor = toNum(activity);

    if (a <= 0 || h <= 0 || w <= 0) return null;

    const bmr =
      gender === "male"
        ? 10 * w + 6.25 * h - 5 * a + 5
        : 10 * w + 6.25 * h - 5 * a - 161;

    const maintenance = bmr * activityFactor;

    const targets: Record<string, number> = {
      lose_fast: maintenance - 1000,
      lose: maintenance - 500,
      maintain: maintenance,
      gain: maintenance + 500,
      gain_fast: maintenance + 1000,
    };

    return { maintenance, target: Math.max(targets[goal] ?? maintenance, 1000) };
  }, [gender, age, heightCm, weightKg, activity, goal]);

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
            { value: "1.2", label: "Sedentary" },
            { value: "1.375", label: "Lightly active" },
            { value: "1.55", label: "Moderately active" },
            { value: "1.725", label: "Very active" },
            { value: "1.9", label: "Extremely active" },
          ]}
        />
        <SelectField
          label="Goal"
          value={goal}
          onChange={setGoal}
          options={[
            { value: "lose_fast", label: "Lose weight fast (-1000 kcal)" },
            { value: "lose", label: "Lose weight (-500 kcal)" },
            { value: "maintain", label: "Maintain weight" },
            { value: "gain", label: "Gain weight (+500 kcal)" },
            { value: "gain_fast", label: "Gain weight fast (+1000 kcal)" },
          ]}
        />
      </FieldGrid>

      {result ? (
        <ResultCard
          title="Daily calorie target"
          rows={[
            { label: "Recommended daily calories", value: `${formatNumber(result.target, 0)} kcal/day`, emphasize: true },
            { label: "Maintenance calories", value: `${formatNumber(result.maintenance, 0)} kcal/day` },
          ]}
        />
      ) : null}
    </div>
  );
}
