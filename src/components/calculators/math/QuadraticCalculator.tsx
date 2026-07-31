"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber, toNum } from "@/lib/format";

export default function QuadraticCalculator() {
  const [a, setA] = useState("1");
  const [b, setB] = useState("-3");
  const [c, setC] = useState("2");

  const result = useMemo(() => {
    const A = toNum(a);
    const B = toNum(b);
    const C = toNum(c);

    if (A === 0) return null;

    const discriminant = B * B - 4 * A * C;

    if (discriminant > 0) {
      const sqrtD = Math.sqrt(discriminant);
      const x1 = (-B + sqrtD) / (2 * A);
      const x2 = (-B - sqrtD) / (2 * A);
      return { type: "two-real" as const, x1, x2, discriminant };
    }
    if (discriminant === 0) {
      const x = -B / (2 * A);
      return { type: "one-real" as const, x, discriminant };
    }
    const realPart = -B / (2 * A);
    const imagPart = Math.sqrt(-discriminant) / (2 * A);
    return { type: "complex" as const, realPart, imagPart, discriminant };
  }, [a, b, c]);

  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-600">
        Solve for x in <span className="font-mono">ax² + bx + c = 0</span>
      </p>
      <FieldGrid>
        <Field label="a" value={a} onChange={setA} />
        <Field label="b" value={b} onChange={setB} />
        <Field label="c" value={c} onChange={setC} />
      </FieldGrid>

      {result === null ? (
        <p className="text-sm text-slate-500">Coefficient &quot;a&quot; cannot be zero (not a quadratic equation).</p>
      ) : result.type === "two-real" ? (
        <ResultCard
          title="Two real roots"
          rows={[
            { label: "x₁", value: formatNumber(result.x1, 4), emphasize: true },
            { label: "x₂", value: formatNumber(result.x2, 4), emphasize: true },
            { label: "Discriminant", value: formatNumber(result.discriminant, 4) },
          ]}
        />
      ) : result.type === "one-real" ? (
        <ResultCard
          title="One repeated real root"
          rows={[
            { label: "x", value: formatNumber(result.x, 4), emphasize: true },
            { label: "Discriminant", value: "0" },
          ]}
        />
      ) : (
        <ResultCard
          title="Two complex roots"
          rows={[
            {
              label: "x₁, x₂",
              value: `${formatNumber(result.realPart, 4)} ± ${formatNumber(result.imagPart, 4)}i`,
              emphasize: true,
            },
            { label: "Discriminant", value: formatNumber(result.discriminant, 4) },
          ]}
        />
      )}
    </div>
  );
}
