"use client";

import { useMemo, useState } from "react";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber } from "@/lib/format";

export default function AverageCalculator() {
  const [input, setInput] = useState("4, 8, 15, 16, 23, 42");

  const result = useMemo(() => {
    const numbers = input
      .split(/[,\s]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map(Number)
      .filter((n) => Number.isFinite(n));

    if (numbers.length === 0) return null;

    const sum = numbers.reduce((a, b) => a + b, 0);
    const mean = sum / numbers.length;
    const sorted = [...numbers].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    const median =
      sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
    const min = sorted[0];
    const max = sorted[sorted.length - 1];

    return { count: numbers.length, sum, mean, median, min, max };
  }, [input]);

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

      {result ? (
        <ResultCard
          title="Statistics"
          rows={[
            { label: "Average (mean)", value: formatNumber(result.mean), emphasize: true },
            { label: "Median", value: formatNumber(result.median) },
            { label: "Sum", value: formatNumber(result.sum) },
            { label: "Count", value: formatNumber(result.count, 0) },
            { label: "Minimum", value: formatNumber(result.min) },
            { label: "Maximum", value: formatNumber(result.max) },
          ]}
        />
      ) : (
        <p className="text-sm text-slate-500">Enter at least one valid number.</p>
      )}
    </div>
  );
}
