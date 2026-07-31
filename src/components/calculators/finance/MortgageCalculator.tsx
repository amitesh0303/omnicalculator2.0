"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatCurrency, toNum } from "@/lib/format";

export default function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState("400000");
  const [downPayment, setDownPayment] = useState("80000");
  const [rate, setRate] = useState("6.75");
  const [years, setYears] = useState("30");
  const [taxRate, setTaxRate] = useState("1.1");
  const [insurance, setInsurance] = useState("1200");
  const [hoa, setHoa] = useState("0");

  const result = useMemo(() => {
    const price = toNum(homePrice);
    const down = toNum(downPayment);
    const principal = Math.max(price - down, 0);
    const n = toNum(years) * 12;
    const r = toNum(rate) / 100 / 12;

    if (principal <= 0 || n <= 0) return null;

    const piEmi =
      r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

    const monthlyTax = (price * (toNum(taxRate) / 100)) / 12;
    const monthlyInsurance = toNum(insurance) / 12;
    const monthlyHoa = toNum(hoa);
    const totalMonthly = piEmi + monthlyTax + monthlyInsurance + monthlyHoa;

    return { principal, piEmi, monthlyTax, monthlyInsurance, monthlyHoa, totalMonthly };
  }, [homePrice, downPayment, rate, years, taxRate, insurance, hoa]);

  return (
    <div className="space-y-6">
      <FieldGrid>
        <Field label="Home price" value={homePrice} onChange={setHomePrice} prefix="$" />
        <Field label="Down payment" value={downPayment} onChange={setDownPayment} prefix="$" />
        <Field label="Interest rate (APR)" value={rate} onChange={setRate} suffix="%" />
        <Field label="Loan term" value={years} onChange={setYears} suffix="years" />
        <Field label="Property tax rate (annual)" value={taxRate} onChange={setTaxRate} suffix="%" />
        <Field label="Home insurance (annual)" value={insurance} onChange={setInsurance} prefix="$" />
        <Field label="HOA dues (monthly)" value={hoa} onChange={setHoa} prefix="$" />
      </FieldGrid>

      {result ? (
        <ResultCard
          title="Estimated monthly payment"
          rows={[
            { label: "Total monthly payment", value: formatCurrency(result.totalMonthly), emphasize: true },
            { label: "Principal & interest", value: formatCurrency(result.piEmi) },
            { label: "Property tax", value: formatCurrency(result.monthlyTax) },
            { label: "Home insurance", value: formatCurrency(result.monthlyInsurance) },
            { label: "HOA dues", value: formatCurrency(result.monthlyHoa) },
            { label: "Loan principal", value: formatCurrency(result.principal) },
          ]}
        />
      ) : null}
    </div>
  );
}
