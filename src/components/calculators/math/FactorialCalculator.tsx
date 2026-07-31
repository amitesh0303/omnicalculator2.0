"use client";

import { useMemo, useState } from "react";
import { Field } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { toNum } from "@/lib/format";

export default function FactorialCalculator() {
  const [n, setN] = useState("10");

  const result = useMemo(() => {
    const num = Math.round(toNum(n));
    if (num < 0 || num > 170) return null; // JS can't represent > 170! in float

    let factorial = 1;
    for (let i = 2; i <= num; i++) {
      factorial *= i;
    }

    // Combinations and permutations helper
    const r = Math.min(Math.round(num / 2), num);
    let permutations = 1;
    for (let i = num; i > num - r; i--) {
      permutations *= i;
    }
    let rFactorial = 1;
    for (let i = 2; i <= r; i++) {
      rFactorial *= i;
    }
    const combinations = permutations / rFactorial;

    return { n: num, factorial, permutations, combinations, r };
  }, [n]);

  return (
    <div className="space-y-6">
      <Field label="n" value={n} onChange={setN} step="1" min={0} help="Enter a non-negative integer (max 170)" />

      {result ? (
        <ResultCard
          title={`${result.n}! (factorial)`}
          rows={[
            { label: `${result.n}!`, value: result.factorial.toLocaleString("en-US", { maximumFractionDigits: 0 }), emphasize: true },
            { label: `P(${result.n}, ${result.r})`, value: result.permutations.toLocaleString("en-US", { maximumFractionDigits: 0 }) },
            { label: `C(${result.n}, ${result.r})`, value: result.combinations.toLocaleString("en-US", { maximumFractionDigits: 0 }) },
          ]}
        />
      ) : (
        <p className="text-sm text-slate-500">Enter a non-negative integer (0 to 170).</p>
      )}
    </div>
  );
}
