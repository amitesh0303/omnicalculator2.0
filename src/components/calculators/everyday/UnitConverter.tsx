"use client";

import { useMemo, useState } from "react";
import { Field, SelectField } from "@/components/ui/Field";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber, toNum } from "@/lib/format";

type UnitDef = { label: string; toBase: number };

const UNIT_GROUPS: Record<string, { baseLabel: string; units: Record<string, UnitDef> }> = {
  length: {
    baseLabel: "meters",
    units: {
      mm: { label: "Millimeters (mm)", toBase: 0.001 },
      cm: { label: "Centimeters (cm)", toBase: 0.01 },
      m: { label: "Meters (m)", toBase: 1 },
      km: { label: "Kilometers (km)", toBase: 1000 },
      in: { label: "Inches (in)", toBase: 0.0254 },
      ft: { label: "Feet (ft)", toBase: 0.3048 },
      yd: { label: "Yards (yd)", toBase: 0.9144 },
      mi: { label: "Miles (mi)", toBase: 1609.34 },
    },
  },
  weight: {
    baseLabel: "kilograms",
    units: {
      mg: { label: "Milligrams (mg)", toBase: 0.000001 },
      g: { label: "Grams (g)", toBase: 0.001 },
      kg: { label: "Kilograms (kg)", toBase: 1 },
      lb: { label: "Pounds (lb)", toBase: 0.453592 },
      oz: { label: "Ounces (oz)", toBase: 0.0283495 },
      tonne: { label: "Metric tons (t)", toBase: 1000 },
    },
  },
  temperature: {
    baseLabel: "celsius",
    units: {
      c: { label: "Celsius (°C)", toBase: 1 },
      f: { label: "Fahrenheit (°F)", toBase: 1 },
      k: { label: "Kelvin (K)", toBase: 1 },
    },
  },
  volume: {
    baseLabel: "liters",
    units: {
      ml: { label: "Milliliters (ml)", toBase: 0.001 },
      l: { label: "Liters (l)", toBase: 1 },
      gal: { label: "US Gallons (gal)", toBase: 3.78541 },
      qt: { label: "US Quarts (qt)", toBase: 0.946353 },
      pt: { label: "US Pints (pt)", toBase: 0.473176 },
      cup: { label: "US Cups", toBase: 0.24 },
      floz: { label: "US Fluid Ounces (fl oz)", toBase: 0.0295735 },
    },
  },
};

function convertTemperature(value: number, from: string, to: string): number {
  let celsius: number;
  if (from === "c") celsius = value;
  else if (from === "f") celsius = ((value - 32) * 5) / 9;
  else celsius = value - 273.15;

  if (to === "c") return celsius;
  if (to === "f") return (celsius * 9) / 5 + 32;
  return celsius + 273.15;
}

export default function UnitConverter() {
  const [group, setGroup] = useState("length");
  const [fromUnit, setFromUnit] = useState("km");
  const [toUnit, setToUnit] = useState("mi");
  const [value, setValue] = useState("5");

  const groupDef = UNIT_GROUPS[group];
  const unitOptions = Object.entries(groupDef.units).map(([key, def]) => ({
    value: key,
    label: def.label,
  }));

  const result = useMemo(() => {
    const v = toNum(value);

    if (group === "temperature") {
      return convertTemperature(v, fromUnit, toUnit);
    }

    const fromDef = groupDef.units[fromUnit];
    const toDef = groupDef.units[toUnit];
    if (!fromDef || !toDef) return null;

    const baseValue = v * fromDef.toBase;
    return baseValue / toDef.toBase;
  }, [value, fromUnit, toUnit, group, groupDef]);

  function handleGroupChange(newGroup: string) {
    setGroup(newGroup);
    const keys = Object.keys(UNIT_GROUPS[newGroup].units);
    setFromUnit(keys[0]);
    setToUnit(keys[1] ?? keys[0]);
  }

  return (
    <div className="space-y-6">
      <SelectField
        label="Category"
        value={group}
        onChange={handleGroupChange}
        options={[
          { value: "length", label: "Length" },
          { value: "weight", label: "Weight / Mass" },
          { value: "temperature", label: "Temperature" },
          { value: "volume", label: "Volume" },
        ]}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:items-end">
        <Field label="Value" value={value} onChange={setValue} />
        <SelectField label="From" value={fromUnit} onChange={setFromUnit} options={unitOptions} />
        <SelectField label="To" value={toUnit} onChange={setToUnit} options={unitOptions} />
      </div>

      {result !== null ? (
        <ResultCard
          rows={[
            {
              label: "Converted value",
              value: `${formatNumber(result, 6)} ${groupDef.units[toUnit]?.label ?? ""}`,
              emphasize: true,
            },
          ]}
        />
      ) : null}
    </div>
  );
}
