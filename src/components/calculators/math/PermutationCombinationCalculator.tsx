"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { toNum } from "@/lib/format";

function factorial(n: number): number {
  if (n <= 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

export default function PermutationCombinationCalculator() {
  const [n, setN] = useState("10");
  const [r, setR] = useState("3");

  const result = useMemo(() => {
    const N = Math.round(toNum(n));
    const R = Math.round(toNum(r));
    if (N < 0 || R < 0 || R > N || N > 170) return null;

    const permutation = factorial(N) / factorial(N - R);
    const combination = permutation / factorial(R);

    return { permutation, combination, n: N, r: R };
  }, [n, r]);

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-600">
        Calculate the number of permutations (order matters) and combinations (order doesn&apos;t matter) of choosing r items from n items.
      </p>
      <FieldGrid>
        <Field label="Total items (n)" value={n} onChange={setN} step="1" min={0} />
        <Field label="Items chosen (r)" value={r} onChange={setR} step="1" min={0} />
      </FieldGrid>

      {result ? (
        <ResultCard
          title="Results"
          rows={[
            {
              label: `P(${result.n}, ${result.r}) — Permutations`,
              value: result.permutation.toLocaleString("en-US", { maximumFractionDigits: 0 }),
              emphasize: true,
            },
            {
              label: `C(${result.n}, ${result.r}) — Combinations`,
              value: result.combination.toLocaleString("en-US", { maximumFractionDigits: 0 }),
              emphasize: true,
            },
          ]}
        />
      ) : (
        <p className="text-sm text-slate-500">n and r must be non-negative integers with r ≤ n ≤ 170.</p>
      )}
    </div>
  );
}
