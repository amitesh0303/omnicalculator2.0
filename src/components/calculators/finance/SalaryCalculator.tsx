"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid, SelectField } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatCurrency, toNum } from "@/lib/format";

export default function SalaryCalculator() {
  const [amount, setAmount] = useState("75000");
  const [period, setPeriod] = useState("annually");
  const [taxRate, setTaxRate] = useState("22");
  const [hoursPerWeek, setHoursPerWeek] = useState("40");

  const result = useMemo(() => {
    const a = toNum(amount);
    const t = toNum(taxRate) / 100;
    const hours = Math.max(toNum(hoursPerWeek), 1);

    let annualGross: number;
    switch (period) {
      case "hourly":
        annualGross = a * hours * 52;
        break;
      case "weekly":
        annualGross = a * 52;
        break;
      case "biweekly":
        annualGross = a * 26;
        break;
      case "monthly":
        annualGross = a * 12;
        break;
      default:
        annualGross = a;
    }

    const annualNet = annualGross * (1 - t);

    return {
      annualGross,
      annualNet,
      monthlyNet: annualNet / 12,
      biweeklyNet: annualNet / 26,
      weeklyNet: annualNet / 52,
      hourlyNet: annualNet / (hours * 52),
    };
  }, [amount, period, taxRate, hoursPerWeek]);

  return (
    <div className="space-y-6">
      <FieldGrid>
        <Field label="Salary amount" value={amount} onChange={setAmount} prefix="$" />
        <SelectField
          label="Pay period"
          value={period}
          onChange={setPeriod}
          options={[
            { value: "hourly", label: "Hourly" },
            { value: "weekly", label: "Weekly" },
            { value: "biweekly", label: "Bi-weekly" },
            { value: "monthly", label: "Monthly" },
            { value: "annually", label: "Annually" },
          ]}
        />
        <Field
          label="Estimated total tax rate"
          value={taxRate}
          onChange={setTaxRate}
          suffix="%"
          help="Combined federal, state & payroll taxes"
        />
        <Field label="Hours worked per week" value={hoursPerWeek} onChange={setHoursPerWeek} />
      </FieldGrid>

      <ResultCard
        title="Take-home pay estimate"
        rows={[
          { label: "Annual take-home", value: formatCurrency(result.annualNet), emphasize: true },
          { label: "Annual gross", value: formatCurrency(result.annualGross) },
          { label: "Monthly take-home", value: formatCurrency(result.monthlyNet) },
          { label: "Bi-weekly take-home", value: formatCurrency(result.biweeklyNet) },
          { label: "Weekly take-home", value: formatCurrency(result.weeklyNet) },
          { label: "Hourly take-home", value: formatCurrency(result.hourlyNet) },
        ]}
      />
    </div>
  );
}
