"use client";

import { useMemo, useState } from "react";
import { Field } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function formatDate(d: Date): string {
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export default function PregnancyCalculator() {
  const [lmp, setLmp] = useState(todayIso());

  const result = useMemo(() => {
    const start = new Date(lmp);
    if (Number.isNaN(start.getTime())) return null;

    const dueDate = addDays(start, 280);
    const today = new Date();
    const daysPregnant = Math.floor((today.getTime() - start.getTime()) / 86400000);
    const weeksPregnant = Math.floor(daysPregnant / 7);
    const remainderDays = Math.max(daysPregnant % 7, 0);

    const trimester = weeksPregnant < 13 ? "First" : weeksPregnant < 27 ? "Second" : "Third";

    return {
      dueDate: formatDate(dueDate),
      weeksPregnant: Math.max(weeksPregnant, 0),
      remainderDays,
      trimester,
      conceptionDate: formatDate(addDays(start, 14)),
    };
  }, [lmp]);

  return (
    <div className="space-y-6">
      <Field label="First day of last menstrual period (LMP)" value={lmp} onChange={setLmp} type="date" />

      {result ? (
        <ResultCard
          title="Pregnancy estimate"
          rows={[
            { label: "Estimated due date", value: result.dueDate, emphasize: true },
            { label: "Current gestational age", value: `${result.weeksPregnant} weeks, ${result.remainderDays} days` },
            { label: "Trimester", value: result.trimester },
            { label: "Estimated conception date", value: result.conceptionDate },
          ]}
        />
      ) : null}
      <p className="text-xs text-slate-500">
        This calculator uses Naegele&apos;s rule (LMP + 280 days) as an estimate only. Confirm your due date with a healthcare provider.
      </p>
    </div>
  );
}
