"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber } from "@/lib/format";

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export default function DateDifferenceCalculator() {
  const [startDate, setStartDate] = useState(todayIso());
  const [endDate, setEndDate] = useState(() => {
    const d = new Date();
    d.setMonth(d.getMonth() + 1);
    return d.toISOString().slice(0, 10);
  });

  const result = useMemo(() => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return null;

    const earlier = start <= end ? start : end;
    const later = start <= end ? end : start;

    let years = later.getFullYear() - earlier.getFullYear();
    let months = later.getMonth() - earlier.getMonth();
    let days = later.getDate() - earlier.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(later.getFullYear(), later.getMonth(), 0);
      days += prevMonth.getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const totalDays = Math.round((later.getTime() - earlier.getTime()) / 86400000);

    return {
      years,
      months,
      days,
      totalDays,
      totalWeeks: totalDays / 7,
      totalHours: totalDays * 24,
      isReversed: start > end,
    };
  }, [startDate, endDate]);

  return (
    <div className="space-y-6">
      <FieldGrid>
        <Field label="Start date" value={startDate} onChange={setStartDate} type="date" />
        <Field label="End date" value={endDate} onChange={setEndDate} type="date" />
      </FieldGrid>

      {result ? (
        <ResultCard
          title="Difference"
          rows={[
            {
              label: "Duration",
              value: `${result.years}y ${result.months}m ${result.days}d`,
              emphasize: true,
            },
            { label: "Total days", value: formatNumber(result.totalDays, 0) },
            { label: "Total weeks", value: formatNumber(result.totalWeeks, 1) },
            { label: "Total hours", value: formatNumber(result.totalHours, 0) },
          ]}
        />
      ) : null}
    </div>
  );
}
