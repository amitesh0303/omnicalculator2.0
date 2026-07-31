"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid, SelectField } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber, toNum } from "@/lib/format";

// U.S. Navy body fat formula (metric, cm)
export default function BodyFatCalculator() {
  const [gender, setGender] = useState("female");
  const [heightCm, setHeightCm] = useState("165");
  const [waistCm, setWaistCm] = useState("75");
  const [neckCm, setNeckCm] = useState("34");
  const [hipCm, setHipCm] = useState("95");

  const result = useMemo(() => {
    const h = toNum(heightCm);
    const waist = toNum(waistCm);
    const neck = toNum(neckCm);
    const hip = toNum(hipCm);

    if (h <= 0 || waist <= 0 || neck <= 0) return null;
    if (waist - neck <= 0) return null;

    let bodyFat: number;
    if (gender === "male") {
      bodyFat =
        495 / (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(h)) - 450;
    } else {
      if (hip <= 0 || waist + hip - neck <= 0) return null;
      bodyFat =
        495 /
          (1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.221 * Math.log10(h)) -
        450;
    }

    return { bodyFat: Math.max(bodyFat, 0) };
  }, [gender, heightCm, waistCm, neckCm, hipCm]);

  return (
    <div className="space-y-6">
      <SelectField
        label="Sex"
        value={gender}
        onChange={setGender}
        options={[
          { value: "female", label: "Female" },
          { value: "male", label: "Male" },
        ]}
      />
      <FieldGrid>
        <Field label="Height" value={heightCm} onChange={setHeightCm} suffix="cm" />
        <Field label="Neck circumference" value={neckCm} onChange={setNeckCm} suffix="cm" />
        <Field label="Waist circumference" value={waistCm} onChange={setWaistCm} suffix="cm" />
        {gender === "female" ? (
          <Field label="Hip circumference" value={hipCm} onChange={setHipCm} suffix="cm" />
        ) : null}
      </FieldGrid>

      {result ? (
        <ResultCard
          title="Estimated body fat (U.S. Navy method)"
          rows={[{ label: "Body fat percentage", value: `${formatNumber(result.bodyFat, 1)}%`, emphasize: true }]}
        />
      ) : (
        <p className="text-sm text-slate-500">Enter valid measurements (waist must exceed neck) to see your result.</p>
      )}
    </div>
  );
}
