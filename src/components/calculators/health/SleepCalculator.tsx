"use client";

import { useMemo, useState } from "react";
import { Field, SelectField } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";

export default function SleepCalculator() {
  const [wakeTime, setWakeTime] = useState("07:00");
  const [mode, setMode] = useState("bedtime");

  const result = useMemo(() => {
    const [hours, minutes] = wakeTime.split(":").map(Number);
    if (Number.isNaN(hours) || Number.isNaN(minutes)) return null;

    const wakeMinutes = hours * 60 + minutes;
    // Average sleep cycle = 90 minutes, fall-asleep time = 15 minutes
    const fallAsleepTime = 15;
    const cycleLength = 90;

    if (mode === "bedtime") {
      // Calculate ideal bedtimes for 4, 5, 6 sleep cycles
      const bedtimes = [6, 5, 4].map((cycles) => {
        let bedMin = wakeMinutes - cycles * cycleLength - fallAsleepTime;
        if (bedMin < 0) bedMin += 1440;
        const h = Math.floor(bedMin / 60) % 24;
        const m = bedMin % 60;
        return { cycles, time: `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`, sleepHours: (cycles * cycleLength) / 60 };
      });
      return { mode: "bedtime" as const, bedtimes };
    } else {
      // User entered bedtime — calculate ideal wake times
      const bedMin = wakeMinutes; // reusing "wakeTime" field for bedtime in this mode
      const wakeTimes = [4, 5, 6].map((cycles) => {
        let wakeMin = bedMin + fallAsleepTime + cycles * cycleLength;
        wakeMin = wakeMin % 1440;
        const h = Math.floor(wakeMin / 60) % 24;
        const m = wakeMin % 60;
        return { cycles, time: `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`, sleepHours: (cycles * cycleLength) / 60 };
      });
      return { mode: "waketime" as const, wakeTimes };
    }
  }, [wakeTime, mode]);

  return (
    <div className="space-y-6">
      <SelectField
        label="I want to calculate"
        value={mode}
        onChange={setMode}
        options={[
          { value: "bedtime", label: "Best bedtime (I know when I need to wake up)" },
          { value: "waketime", label: "Best wake time (I know when I'm going to bed)" },
        ]}
      />
      <Field
        label={mode === "bedtime" ? "Wake-up time" : "Bedtime"}
        value={wakeTime}
        onChange={setWakeTime}
        type="text"
        placeholder="HH:MM (24-hour)"
        help="Enter time in 24-hour format (e.g. 07:00 or 23:30)"
      />

      {result && result.mode === "bedtime" ? (
        <ResultCard
          title="Ideal bedtimes (to wake at the end of a sleep cycle)"
          rows={result.bedtimes.map((b) => ({
            label: `${b.cycles} cycles (${b.sleepHours}h sleep)`,
            value: b.time,
            emphasize: b.cycles === 6,
          }))}
        />
      ) : result && result.mode === "waketime" ? (
        <ResultCard
          title="Ideal wake-up times"
          rows={result.wakeTimes.map((w) => ({
            label: `${w.cycles} cycles (${w.sleepHours}h sleep)`,
            value: w.time,
            emphasize: w.cycles === 6,
          }))}
        />
      ) : null}
      <p className="text-xs text-slate-500">
        Based on 90-minute sleep cycles and 15 minutes to fall asleep. Individual cycles can vary from 80 to 120 minutes.
      </p>
    </div>
  );
}
