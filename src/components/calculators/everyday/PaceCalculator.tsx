"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid, SelectField } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber, toNum } from "@/lib/format";

export default function PaceCalculator() {
  const [solveFor, setSolveFor] = useState("pace");
  const [distance, setDistance] = useState("5");
  const [unit, setUnit] = useState("km");
  const [hours, setHours] = useState("0");
  const [minutes, setMinutes] = useState("25");
  const [seconds, setSeconds] = useState("0");
  const [paceMin, setPaceMin] = useState("5");
  const [paceSec, setPaceSec] = useState("0");

  const result = useMemo(() => {
    const dist = toNum(distance);
    const totalTimeSec = toNum(hours) * 3600 + toNum(minutes) * 60 + toNum(seconds);
    const totalPaceSec = toNum(paceMin) * 60 + toNum(paceSec);

    if (solveFor === "pace") {
      if (dist <= 0 || totalTimeSec <= 0) return null;
      const paceSecondsPerUnit = totalTimeSec / dist;
      const pMin = Math.floor(paceSecondsPerUnit / 60);
      const pSec = Math.round(paceSecondsPerUnit % 60);
      const speed = dist / (totalTimeSec / 3600);
      return { label: "Pace", value: `${pMin}:${pSec.toString().padStart(2, "0")} min/${unit}`, speed: `${formatNumber(speed, 2)} ${unit}/h` };
    }
    if (solveFor === "time") {
      if (dist <= 0 || totalPaceSec <= 0) return null;
      const totalSec = dist * totalPaceSec;
      const h = Math.floor(totalSec / 3600);
      const m = Math.floor((totalSec % 3600) / 60);
      const s = Math.round(totalSec % 60);
      return { label: "Finish time", value: `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`, speed: null };
    }
    // solve for distance
    if (totalTimeSec <= 0 || totalPaceSec <= 0) return null;
    const d = totalTimeSec / totalPaceSec;
    return { label: "Distance", value: `${formatNumber(d, 2)} ${unit}`, speed: null };
  }, [solveFor, distance, unit, hours, minutes, seconds, paceMin, paceSec]);

  return (
    <div className="space-y-6">
      <SelectField
        label="Solve for"
        value={solveFor}
        onChange={setSolveFor}
        options={[
          { value: "pace", label: "Pace (from distance & time)" },
          { value: "time", label: "Time (from distance & pace)" },
          { value: "distance", label: "Distance (from time & pace)" },
        ]}
      />

      <SelectField
        label="Unit"
        value={unit}
        onChange={setUnit}
        options={[
          { value: "km", label: "Kilometers" },
          { value: "mi", label: "Miles" },
        ]}
      />

      <FieldGrid>
        {solveFor !== "distance" && (
          <Field label="Distance" value={distance} onChange={setDistance} suffix={unit} />
        )}
        {solveFor !== "time" && (
          <>
            <Field label="Hours" value={hours} onChange={setHours} step="1" />
            <Field label="Minutes" value={minutes} onChange={setMinutes} step="1" />
            <Field label="Seconds" value={seconds} onChange={setSeconds} step="1" />
          </>
        )}
        {solveFor !== "pace" && (
          <>
            <Field label="Pace (minutes)" value={paceMin} onChange={setPaceMin} step="1" suffix={`min/${unit}`} />
            <Field label="Pace (seconds)" value={paceSec} onChange={setPaceSec} step="1" suffix="sec" />
          </>
        )}
      </FieldGrid>

      {result ? (
        <ResultCard
          rows={[
            { label: result.label, value: result.value, emphasize: true },
            ...(result.speed ? [{ label: "Speed", value: result.speed }] : []),
          ]}
        />
      ) : (
        <p className="text-sm text-slate-500">Enter valid positive numbers to calculate.</p>
      )}
    </div>
  );
}
