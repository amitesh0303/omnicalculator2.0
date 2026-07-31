"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatCurrency, toNum } from "@/lib/format";

export default function DiscountCalculator() {
  const [price, setPrice] = useState("120");
  const [discount, setDiscount] = useState("25");
  const [taxRate, setTaxRate] = useState("0");

  const result = useMemo(() => {
    const p = toNum(price);
    const d = toNum(discount) / 100;
    const t = toNum(taxRate) / 100;

    const discountAmount = p * d;
    const salePrice = p - discountAmount;
    const taxAmount = salePrice * t;
    const finalPrice = salePrice + taxAmount;

    return { discountAmount, salePrice, taxAmount, finalPrice };
  }, [price, discount, taxRate]);

  return (
    <div className="space-y-6">
      <FieldGrid>
        <Field label="Original price" value={price} onChange={setPrice} prefix="$" />
        <Field label="Discount" value={discount} onChange={setDiscount} suffix="%" />
        <Field label="Sales tax (optional)" value={taxRate} onChange={setTaxRate} suffix="%" />
      </FieldGrid>

      <ResultCard
        title="You save"
        rows={[
          { label: "Final price (after tax)", value: formatCurrency(result.finalPrice), emphasize: true },
          { label: "You save", value: formatCurrency(result.discountAmount) },
          { label: "Sale price (before tax)", value: formatCurrency(result.salePrice) },
          { label: "Tax amount", value: formatCurrency(result.taxAmount) },
        ]}
      />
    </div>
  );
}
