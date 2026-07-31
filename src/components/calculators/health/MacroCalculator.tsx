"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid, SelectField } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber, toNum } from "@/lib/format";

export default function MacroCalculator() {
  const [gender, setGender] = useState("female");
  const [age, setAge] = useState("30");
  const [heightCm, setHeightCm] = useState("165");
  const [weightKg, setWeightKg] = useState("65");
  const [activity, setActivity] = useState("1.375");
  const [goal, setGoal] = useState("maintain");
  const [split, setSplit] = useState("balanced");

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
    const adjustments: Record<string, number> = {
      lose: -500,
      maintain: 0,
      gain: 500,
    };
    const calories = Math.max(maintenance + (adjustments[goal] ?? 0), 1200);

    // Macro splits
    const splits: Record<string, { protein: number; carbs: number; fat: number }> = {
      balanced: { protein: 0.3, carbs: 0.4, fat: 0.3 },
      "low-carb": { protein: 0.35, carbs: 0.25, fat: 0.4 },
      "high-protein": { protein: 0.4, carbs: 0.35, fat: 0.25 },
      keto: { protein: 0.25, carbs: 0.05, fat: 0.7 },
    };
    const s = splits[split] ?? splits.balanced;

    const proteinG = (calories * s.protein) / 4;
    const carbsG = (calories * s.carbs) / 4;
    const fatG = (calories * s.fat) / 9;

    return { calories, proteinG, carbsG, fatG };
  }, [gender, age, heightCm, weightKg, activity, goal, split]);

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
            { value: "lose", label: "Lose weight (-500 kcal)" },
            { value: "maintain", label: "Maintain weight" },
            { value: "gain", label: "Gain weight (+500 kcal)" },
          ]}
        />
        <SelectField
          label="Macro split"
          value={split}
          onChange={setSplit}
          options={[
            { value: "balanced", label: "Balanced (30/40/30)" },
            { value: "low-carb", label: "Low carb (35/25/40)" },
            { value: "high-protein", label: "High protein (40/35/25)" },
            { value: "keto", label: "Keto (25/5/70)" },
          ]}
        />
      </FieldGrid>

      {result ? (
        <ResultCard
          title="Daily macro targets"
          rows={[
            { label: "Calories", value: `${formatNumber(result.calories, 0)} kcal/day`, emphasize: true },
            { label: "Protein", value: `${formatNumber(result.proteinG, 0)} g` },
            { label: "Carbohydrates", value: `${formatNumber(result.carbsG, 0)} g` },
            { label: "Fat", value: `${formatNumber(result.fatG, 0)} g` },
          ]}
        />
      ) : null}
    </div>
  );
}
