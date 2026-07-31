"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid, SelectField } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";

export default function TimeCalculator() {
  const [h1, setH1] = useState("2");
  const [m1, setM1] = useState("30");
  const [s1, setS1] = useState("0");
  const [operation, setOperation] = useState("add");
  const [h2, setH2] = useState("1");
  const [m2, setM2] = useState("45");
  const [s2, setS2] = useState("0");

  const result = useMemo(() => {
    const total1 = (Number(h1) || 0) * 3600 + (Number(m1) || 0) * 60 + (Number(s1) || 0);
    const total2 = (Number(h2) || 0) * 3600 + (Number(m2) || 0) * 60 + (Number(s2) || 0);

    let totalSeconds = operation === "add" ? total1 + total2 : total1 - total2;
    const negative = totalSeconds < 0;
    totalSeconds = Math.abs(totalSeconds);

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = Math.floor(totalSeconds % 60);

    return { hours, minutes, seconds, negative, totalSeconds: negative ? -totalSeconds : totalSeconds };
  }, [h1, m1, s1, h2, m2, s2, operation]);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-2 text-sm font-semibold text-slate-800">Time 1</h3>
        <FieldGrid>
          <Field label="Hours" value={h1} onChange={setH1} step="1" />
          <Field label="Minutes" value={m1} onChange={setM1} step="1" />
          <Field label="Seconds" value={s1} onChange={setS1} step="1" />
        </FieldGrid>
      </div>

      <SelectField
        label="Operation"
        value={operation}
        onChange={setOperation}
        options={[
          { value: "add", label: "Add (+)" },
          { value: "subtract", label: "Subtract (−)" },
        ]}
      />

      <div>
        <h3 className="mb-2 text-sm font-semibold text-slate-800">Time 2</h3>
        <FieldGrid>
          <Field label="Hours" value={h2} onChange={setH2} step="1" />
          <Field label="Minutes" value={m2} onChange={setM2} step="1" />
          <Field label="Seconds" value={s2} onChange={setS2} step="1" />
        </FieldGrid>
      </div>

      <ResultCard
        title="Result"
        rows={[
          {
            label: "Total",
            value: `${result.negative ? "-" : ""}${result.hours}h ${result.minutes}m ${result.seconds}s`,
            emphasize: true,
          },
          { label: "Total seconds", value: result.totalSeconds },
        ]}
      />
    </div>
  );
}
