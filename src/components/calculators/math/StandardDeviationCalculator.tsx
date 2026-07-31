"use client";

import { useMemo, useState } from "react";
import { SelectField } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber } from "@/lib/format";

export default function StandardDeviationCalculator() {
  const [input, setInput] = useState("2, 4, 4, 4, 5, 5, 7, 9");
  const [mode, setMode] = useState("population");

  const result = useMemo(() => {
    const numbers = input
      .split(/[,\s]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map(Number)
      .filter((n) => Number.isFinite(n));

    if (numbers.length === 0) return null;
    if (mode === "sample" && numbers.length < 2) return null;

    const n = numbers.length;
    const mean = numbers.reduce((a, b) => a + b, 0) / n;
    const squaredDiffs = numbers.map((x) => (x - mean) ** 2);
    const sumSquaredDiffs = squaredDiffs.reduce((a, b) => a + b, 0);
    const divisor = mode === "sample" ? n - 1 : n;
    const variance = sumSquaredDiffs / divisor;
    const stdDev = Math.sqrt(variance);

    return { mean, variance, stdDev, n };
  }, [input, mode]);

  return (
    <div className="space-y-6">
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-slate-700">
          Enter numbers (separated by commas or spaces)
        </span>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={3}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </label>
      <SelectField
        label="Data type"
        value={mode}
        onChange={setMode}
        options={[
          { value: "population", label: "Population" },
          { value: "sample", label: "Sample" },
        ]}
      />

      {result ? (
        <ResultCard
          title="Result"
          rows={[
            { label: "Standard deviation", value: formatNumber(result.stdDev, 4), emphasize: true },
            { label: "Variance", value: formatNumber(result.variance, 4) },
            { label: "Mean", value: formatNumber(result.mean, 4) },
            { label: "Count", value: formatNumber(result.n, 0) },
          ]}
        />
      ) : (
        <p className="text-sm text-slate-500">Sample mode requires at least two numbers.</p>
      )}
    </div>
  );
}
