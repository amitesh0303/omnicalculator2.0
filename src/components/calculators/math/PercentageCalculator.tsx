"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber, toNum } from "@/lib/format";

export default function PercentageCalculator() {
  const [x, setX] = useState("25");
  const [y, setY] = useState("200");

  const [valueA, setValueA] = useState("50");
  const [valueB, setValueB] = useState("80");

  const whatIsXofY = useMemo(() => (toNum(x) / 100) * toNum(y), [x, y]);
  const changeResult = useMemo(() => {
    const a = toNum(valueA);
    const b = toNum(valueB);
    if (a === 0) return null;
    return ((b - a) / Math.abs(a)) * 100;
  }, [valueA, valueB]);

  return (
    <div className="space-y-8">
      <div>
        <h3 className="mb-3 text-sm font-semibold text-slate-800">What is X% of Y?</h3>
        <FieldGrid>
          <Field label="X (percentage)" value={x} onChange={setX} suffix="%" />
          <Field label="Y (base number)" value={y} onChange={setY} />
        </FieldGrid>
        <ResultCard
          rows={[{ label: `${x || 0}% of ${y || 0} is`, value: formatNumber(whatIsXofY), emphasize: true }]}
        />
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-slate-800">Percentage change from A to B</h3>
        <FieldGrid>
          <Field label="Value A (original)" value={valueA} onChange={setValueA} />
          <Field label="Value B (new)" value={valueB} onChange={setValueB} />
        </FieldGrid>
        {changeResult !== null ? (
          <ResultCard
            rows={[
              {
                label: "Percentage change",
                value: `${changeResult >= 0 ? "+" : ""}${formatNumber(changeResult)}%`,
                emphasize: true,
              },
            ]}
          />
        ) : null}
      </div>
    </div>
  );
}
