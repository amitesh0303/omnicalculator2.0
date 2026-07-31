"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid, SelectField } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber, toNum } from "@/lib/format";

export default function IdealWeightCalculator() {
  const [gender, setGender] = useState("female");
  const [heightCm, setHeightCm] = useState("165");

  const result = useMemo(() => {
    const h = toNum(heightCm);
    if (h <= 0) return null;

    const totalInches = h / 2.54;
    const inchesOver5Feet = Math.max(totalInches - 60, 0);

    // Devine formula
    const devine = gender === "male" ? 50 + 2.3 * inchesOver5Feet : 45.5 + 2.3 * inchesOver5Feet;
    // Robinson formula
    const robinson = gender === "male" ? 52 + 1.9 * inchesOver5Feet : 49 + 1.7 * inchesOver5Feet;
    // Miller formula
    const miller = gender === "male" ? 56.2 + 1.41 * inchesOver5Feet : 53.1 + 1.36 * inchesOver5Feet;
    // Hamwi formula
    const hamwi = gender === "male" ? 48 + 2.7 * inchesOver5Feet : 45.5 + 2.2 * inchesOver5Feet;

    return { devine, robinson, miller, hamwi };
  }, [gender, heightCm]);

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
        <Field label="Height" value={heightCm} onChange={setHeightCm} suffix="cm" />
      </FieldGrid>

      {result ? (
        <ResultCard
          title="Ideal body weight estimates"
          rows={[
            { label: "Devine formula", value: `${formatNumber(result.devine, 1)} kg`, emphasize: true },
            { label: "Robinson formula", value: `${formatNumber(result.robinson, 1)} kg` },
            { label: "Miller formula", value: `${formatNumber(result.miller, 1)} kg` },
            { label: "Hamwi formula", value: `${formatNumber(result.hamwi, 1)} kg` },
          ]}
        />
      ) : null}
    </div>
  );
}
