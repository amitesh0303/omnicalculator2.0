"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { toNum } from "@/lib/format";

export default function HeartRateZoneCalculator() {
  const [age, setAge] = useState("30");
  const [restingHr, setRestingHr] = useState("65");

  const result = useMemo(() => {
    const a = toNum(age);
    const rhr = toNum(restingHr);
    if (a <= 0 || a >= 120) return null;

    const maxHr = 220 - a;
    const hrReserve = maxHr - rhr;

    const zones = [
      { name: "Zone 1 (Warm-up)", min: 0.5, max: 0.6 },
      { name: "Zone 2 (Fat burn)", min: 0.6, max: 0.7 },
      { name: "Zone 3 (Cardio)", min: 0.7, max: 0.8 },
      { name: "Zone 4 (Hard)", min: 0.8, max: 0.9 },
      { name: "Zone 5 (Maximum)", min: 0.9, max: 1.0 },
    ].map((z) => ({
      name: z.name,
      low: Math.round(hrReserve * z.min + rhr),
      high: Math.round(hrReserve * z.max + rhr),
    }));

    return { maxHr, hrReserve, zones };
  }, [age, restingHr]);

  return (
    <div className="space-y-6">
      <FieldGrid>
        <Field label="Age" value={age} onChange={setAge} suffix="years" />
        <Field label="Resting heart rate" value={restingHr} onChange={setRestingHr} suffix="bpm" help="Measure first thing in the morning" />
      </FieldGrid>

      {result ? (
        <>
          <ResultCard
            title="Heart rate overview"
            rows={[
              { label: "Estimated max heart rate", value: `${result.maxHr} bpm`, emphasize: true },
              { label: "Heart rate reserve", value: `${result.hrReserve} bpm` },
            ]}
          />
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="mb-3 text-sm font-semibold text-slate-900">Training zones (Karvonen method)</h3>
            <div className="space-y-2">
              {result.zones.map((z) => (
                <div key={z.name} className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">{z.name}</span>
                  <span className="font-semibold text-slate-800">{z.low} – {z.high} bpm</span>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
