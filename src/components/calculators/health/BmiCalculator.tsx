"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid, SelectField } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber, toNum } from "@/lib/format";

function classify(bmi: number): string {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal weight";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

export default function BmiCalculator() {
  const [unit, setUnit] = useState("metric");
  const [heightCm, setHeightCm] = useState("170");
  const [weightKg, setWeightKg] = useState("68");
  const [heightFt, setHeightFt] = useState("5");
  const [heightIn, setHeightIn] = useState("7");
  const [weightLb, setWeightLb] = useState("150");

  const result = useMemo(() => {
    let heightMeters: number;
    let weightKilos: number;

    if (unit === "metric") {
      heightMeters = toNum(heightCm) / 100;
      weightKilos = toNum(weightKg);
    } else {
      const totalInches = toNum(heightFt) * 12 + toNum(heightIn);
      heightMeters = totalInches * 0.0254;
      weightKilos = toNum(weightLb) * 0.453592;
    }

    if (heightMeters <= 0) return null;

    const bmi = weightKilos / (heightMeters * heightMeters);
    return { bmi, category: classify(bmi) };
  }, [unit, heightCm, weightKg, heightFt, heightIn, weightLb]);

  return (
    <div className="space-y-6">
      <SelectField
        label="Units"
        value={unit}
        onChange={setUnit}
        options={[
          { value: "metric", label: "Metric (cm / kg)" },
          { value: "imperial", label: "Imperial (ft, in / lb)" },
        ]}
      />

      {unit === "metric" ? (
        <FieldGrid>
          <Field label="Height" value={heightCm} onChange={setHeightCm} suffix="cm" />
          <Field label="Weight" value={weightKg} onChange={setWeightKg} suffix="kg" />
        </FieldGrid>
      ) : (
        <FieldGrid>
          <Field label="Height (feet)" value={heightFt} onChange={setHeightFt} suffix="ft" />
          <Field label="Height (inches)" value={heightIn} onChange={setHeightIn} suffix="in" />
          <Field label="Weight" value={weightLb} onChange={setWeightLb} suffix="lb" />
        </FieldGrid>
      )}

      {result ? (
        <ResultCard
          title="Your BMI"
          rows={[
            { label: "BMI", value: formatNumber(result.bmi, 1), emphasize: true },
            { label: "Category", value: result.category },
          ]}
        />
      ) : null}
    </div>
  );
}
