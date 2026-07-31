import type { ReactNode } from "react";

interface ResultRow {
  label: string;
  value: ReactNode;
  emphasize?: boolean;
}

export function ResultCard({ title, rows }: { title?: string; rows: ResultRow[] }) {
  return (
    <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-5">
      {title ? <h3 className="mb-3 text-sm font-semibold text-blue-900">{title}</h3> : null}
      <dl className="space-y-2.5">
        {rows.map((row, i) => (
          <div key={i} className="flex items-baseline justify-between gap-4">
            <dt className="text-sm text-slate-600">{row.label}</dt>
            <dd
              className={
                row.emphasize
                  ? "text-xl font-bold text-blue-700"
                  : "text-sm font-semibold text-slate-800"
              }
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
