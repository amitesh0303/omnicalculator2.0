"use client";

import { useMemo, useState } from "react";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber } from "@/lib/format";

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a;
}

export default function GcdLcmCalculator() {
  const [input, setInput] = useState("12, 18, 30");

  const result = useMemo(() => {
    const numbers = input
      .split(/[,\s]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => Math.round(Number(s)))
      .filter((n) => Number.isFinite(n) && n !== 0);

    if (numbers.length < 2) return null;

    const overallGcd = numbers.reduce((acc, n) => gcd(acc, n));
    const overallLcm = numbers.reduce((acc, n) => (acc * Math.abs(n)) / gcd(acc, n));

    return { gcd: overallGcd, lcm: overallLcm };
  }, [input]);

  return (
    <div className="space-y-6">
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-slate-700">
          Enter at least two whole numbers (separated by commas or spaces)
        </span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </label>

      {result ? (
        <ResultCard
          title="Result"
          rows={[
            { label: "Greatest Common Divisor (GCD)", value: formatNumber(result.gcd, 0), emphasize: true },
            { label: "Least Common Multiple (LCM)", value: formatNumber(result.lcm, 0) },
          ]}
        />
      ) : (
        <p className="text-sm text-slate-500">Enter at least two non-zero whole numbers.</p>
      )}
    </div>
  );
}
