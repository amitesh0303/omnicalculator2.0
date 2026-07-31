"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid, SelectField } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber, toNum } from "@/lib/format";

export default function SpeedDistanceTimeCalculator() {
  const [solveFor, setSolveFor] = useState("time");
  const [speed, setSpeed] = useState("60");
  const [distance, setDistance] = useState("120");
  const [timeHours, setTimeHours] = useState("2");

  const result = useMemo(() => {
    const s = toNum(speed);
    const d = toNum(distance);
    const t = toNum(timeHours);

    if (solveFor === "time") {
      if (s <= 0) return null;
      return { label: "Time", value: `${formatNumber(d / s)} hours` };
    }
    if (solveFor === "distance") {
      return { label: "Distance", value: `${formatNumber(s * t)} miles/km` };
    }
    if (t <= 0) return null;
    return { label: "Speed", value: `${formatNumber(d / t)} miles/km per hour` };
  }, [solveFor, speed, distance, timeHours]);

  return (
    <div className="space-y-6">
      <SelectField
        label="Solve for"
        value={solveFor}
        onChange={setSolveFor}
        options={[
          { value: "time", label: "Time (given speed & distance)" },
          { value: "distance", label: "Distance (given speed & time)" },
          { value: "speed", label: "Speed (given distance & time)" },
        ]}
      />

      <FieldGrid>
        {solveFor !== "speed" && (
          <Field label="Speed" value={speed} onChange={setSpeed} suffix="units/hour" />
        )}
        {solveFor !== "distance" && (
          <Field label="Distance" value={distance} onChange={setDistance} suffix="units" />
        )}
        {solveFor !== "time" && (
          <Field label="Time" value={timeHours} onChange={setTimeHours} suffix="hours" />
        )}
      </FieldGrid>

      {result ? (
        <ResultCard rows={[{ label: result.label, value: result.value, emphasize: true }]} />
      ) : (
        <p className="text-sm text-slate-500">Enter values greater than zero for the fields shown.</p>
      )}
    </div>
  );
}
