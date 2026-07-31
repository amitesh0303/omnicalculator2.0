"use client";

import { useMemo, useState } from "react";
import { Field } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { toNum } from "@/lib/format";

export default function ScientificNotationCalculator() {
  const [number, setNumber] = useState("123456.789");

  const result = useMemo(() => {
    const n = toNum(number);
    if (n === 0) return { scientific: "0", exponent: 0, mantissa: 0, engineering: "0" };

    const exponent = Math.floor(Math.log10(Math.abs(n)));
    const mantissa = n / Math.pow(10, exponent);

    // Engineering notation (exponent multiple of 3)
    const engExp = Math.floor(exponent / 3) * 3;
    const engMantissa = n / Math.pow(10, engExp);

    return {
      scientific: `${mantissa.toFixed(6)} × 10^${exponent}`,
      exponent,
      mantissa,
      engineering: `${engMantissa.toFixed(4)} × 10^${engExp}`,
      eNotation: n.toExponential(6),
    };
  }, [number]);

  return (
    <div className="space-y-6">
      <Field label="Enter a number" value={number} onChange={setNumber} type="text" placeholder="e.g. 123456.789 or 0.00045" />

      <ResultCard
        title="Notation conversions"
        rows={[
          { label: "Scientific notation", value: result.scientific, emphasize: true },
          { label: "E notation", value: result.eNotation ?? "-" },
          { label: "Engineering notation", value: result.engineering },
          { label: "Exponent", value: String(result.exponent) },
        ]}
      />
    </div>
  );
}
