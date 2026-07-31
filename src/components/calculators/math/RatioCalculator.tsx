"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber, toNum } from "@/lib/format";

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a;
}

export default function RatioCalculator() {
  const [a, setA] = useState("4");
  const [b, setB] = useState("8");
  const [c, setC] = useState("");
  const [d, setD] = useState("20");

  const result = useMemo(() => {
    const A = toNum(a);
    const B = toNum(b);
    let C = toNum(c);
    let D = toNum(d);

    if (A === 0 || B === 0) return null;

    // Simplify A:B
    const divisor = gcd(A, B) || 1;
    const simplifiedA = A / divisor;
    const simplifiedB = B / divisor;

    // Solve for missing value in A:B = C:D
    if (!c && D) {
      C = (A * D) / B;
    } else if (!d && C) {
      D = (B * C) / A;
    }

    return { simplifiedA, simplifiedB, C, D, decimal: A / B };
  }, [a, b, c, d]);

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-600">Simplify A:B, and optionally solve A:B = C:D by leaving one of C or D blank.</p>
      <FieldGrid>
        <Field label="A" value={a} onChange={setA} />
        <Field label="B" value={b} onChange={setB} />
        <Field label="C" value={c} onChange={setC} placeholder="leave blank to solve" />
        <Field label="D" value={d} onChange={setD} placeholder="leave blank to solve" />
      </FieldGrid>

      {result ? (
        <ResultCard
          title="Result"
          rows={[
            {
              label: "Simplified ratio",
              value: `${formatNumber(result.simplifiedA, 4)} : ${formatNumber(result.simplifiedB, 4)}`,
              emphasize: true,
            },
            { label: "Decimal equivalent", value: formatNumber(result.decimal, 4) },
            {
              label: "Solved proportion",
              value: `${formatNumber(toNum(a), 4)} : ${formatNumber(toNum(b), 4)} = ${formatNumber(result.C, 4)} : ${formatNumber(result.D, 4)}`,
            },
          ]}
        />
      ) : (
        <p className="text-sm text-slate-500">A and B must both be non-zero.</p>
      )}
    </div>
  );
}
