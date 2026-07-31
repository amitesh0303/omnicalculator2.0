"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber } from "@/lib/format";

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export default function AgeCalculator() {
  const [birthDate, setBirthDate] = useState("1995-06-15");
  const [targetDate, setTargetDate] = useState(todayIso());

  const result = useMemo(() => {
    const birth = new Date(birthDate);
    const target = new Date(targetDate);

    if (Number.isNaN(birth.getTime()) || Number.isNaN(target.getTime())) return null;
    if (target < birth) return null;

    let years = target.getFullYear() - birth.getFullYear();
    let months = target.getMonth() - birth.getMonth();
    let days = target.getDate() - birth.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(target.getFullYear(), target.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const totalDays = Math.floor((target.getTime() - birth.getTime()) / 86400000);
    const totalWeeks = totalDays / 7;
    const totalMonths = years * 12 + months;

    return { years, months, days, totalDays, totalWeeks, totalMonths };
  }, [birthDate, targetDate]);

  return (
    <div className="space-y-6">
      <FieldGrid>
        <Field label="Date of birth" value={birthDate} onChange={setBirthDate} type="date" />
        <Field label="Age at date" value={targetDate} onChange={setTargetDate} type="date" />
      </FieldGrid>

      {result ? (
        <ResultCard
          title="Your age"
          rows={[
            {
              label: "Age",
              value: `${result.years} years, ${result.months} months, ${result.days} days`,
              emphasize: true,
            },
            { label: "Total months", value: formatNumber(result.totalMonths, 0) },
            { label: "Total weeks", value: formatNumber(result.totalWeeks, 0) },
            { label: "Total days", value: formatNumber(result.totalDays, 0) },
          ]}
        />
      ) : (
        <p className="text-sm text-slate-500">The target date must be on or after the birth date.</p>
      )}
    </div>
  );
}
