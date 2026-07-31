"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber, toNum } from "@/lib/format";

export default function LogarithmCalculator() {
  const [value, setValue] = useState("100");
  const [base, setBase] = useState("10");

  const result = useMemo(() => {
    const x = toNum(value);
    const b = toNum(base);

    if (x <= 0 || b <= 0 || b === 1) return null;

    const logBase = Math.log(x) / Math.log(b);
    const ln = Math.log(x);
    const log10 = Math.log10(x);
    const log2 = Math.log2(x);

    return { logBase, ln, log10, log2 };
  }, [value, base]);

  return (
    <div className="space-y-6">
      <FieldGrid>
        <Field label="Value (x)" value={value} onChange={setValue} help="Must be positive" />
        <Field label="Base (b)" value={base} onChange={setBase} help="Must be positive and not 1" />
      </FieldGrid>

      {result ? (
        <ResultCard
          title="Logarithm results"
          rows={[
            { label: `log₍${base}₎(${value})`, value: formatNumber(result.logBase, 6), emphasize: true },
            { label: `ln(${value}) [base e]`, value: formatNumber(result.ln, 6) },
            { label: `log₁₀(${value})`, value: formatNumber(result.log10, 6) },
            { label: `log₂(${value})`, value: formatNumber(result.log2, 6) },
          ]}
        />
      ) : (
        <p className="text-sm text-slate-500">Value must be positive; base must be positive and not equal to 1.</p>
      )}
    </div>
  );
}
