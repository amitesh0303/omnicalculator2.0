"use client";

import { useMemo, useState } from "react";
import { Field, FieldGrid, SelectField } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber, toNum } from "@/lib/format";

export default function AreaCalculator() {
  const [shape, setShape] = useState("rectangle");
  const [dim1, setDim1] = useState("10");
  const [dim2, setDim2] = useState("5");
  const [dim3, setDim3] = useState("8");

  const result = useMemo(() => {
    const a = toNum(dim1);
    const b = toNum(dim2);
    const c = toNum(dim3);

    let area: number | null = null;
    let perimeter: number | null = null;

    switch (shape) {
      case "rectangle":
        area = a * b;
        perimeter = 2 * (a + b);
        break;
      case "square":
        area = a * a;
        perimeter = 4 * a;
        break;
      case "circle":
        area = Math.PI * a * a;
        perimeter = 2 * Math.PI * a;
        break;
      case "triangle":
        // Using base and height
        area = 0.5 * a * b;
        // Approximate perimeter using third side if given
        perimeter = a + b + c;
        break;
      case "trapezoid":
        // a = base1, b = base2, c = height
        area = 0.5 * (a + b) * c;
        perimeter = null;
        break;
      case "ellipse":
        area = Math.PI * a * b;
        // Ramanujan approximation
        perimeter = Math.PI * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b)));
        break;
    }

    return { area, perimeter };
  }, [shape, dim1, dim2, dim3]);

  const shapeLabels: Record<string, { d1: string; d2: string; d3: string }> = {
    rectangle: { d1: "Length", d2: "Width", d3: "" },
    square: { d1: "Side length", d2: "", d3: "" },
    circle: { d1: "Radius", d2: "", d3: "" },
    triangle: { d1: "Base", d2: "Height", d3: "Third side (for perimeter)" },
    trapezoid: { d1: "Base 1", d2: "Base 2", d3: "Height" },
    ellipse: { d1: "Semi-major axis (a)", d2: "Semi-minor axis (b)", d3: "" },
  };

  const labels = shapeLabels[shape] ?? shapeLabels.rectangle;

  return (
    <div className="space-y-6">
      <SelectField
        label="Shape"
        value={shape}
        onChange={setShape}
        options={[
          { value: "rectangle", label: "Rectangle" },
          { value: "square", label: "Square" },
          { value: "circle", label: "Circle" },
          { value: "triangle", label: "Triangle" },
          { value: "trapezoid", label: "Trapezoid" },
          { value: "ellipse", label: "Ellipse" },
        ]}
      />

      <FieldGrid>
        {labels.d1 && <Field label={labels.d1} value={dim1} onChange={setDim1} />}
        {labels.d2 && <Field label={labels.d2} value={dim2} onChange={setDim2} />}
        {labels.d3 && <Field label={labels.d3} value={dim3} onChange={setDim3} />}
      </FieldGrid>

      {result.area !== null ? (
        <ResultCard
          title="Result"
          rows={[
            { label: "Area", value: `${formatNumber(result.area, 4)} sq units`, emphasize: true },
            ...(result.perimeter !== null
              ? [{ label: "Perimeter / Circumference", value: `${formatNumber(result.perimeter, 4)} units` }]
              : []),
          ]}
        />
      ) : null}
    </div>
  );
}
