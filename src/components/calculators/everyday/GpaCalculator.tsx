"use client";

import { useMemo, useState } from "react";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber } from "@/lib/format";

const GRADE_POINTS: Record<string, number> = {
  "A+": 4.0,
  A: 4.0,
  "A-": 3.7,
  "B+": 3.3,
  B: 3.0,
  "B-": 2.7,
  "C+": 2.3,
  C: 2.0,
  "C-": 1.7,
  "D+": 1.3,
  D: 1.0,
  F: 0.0,
};

interface Course {
  id: number;
  name: string;
  grade: string;
  credits: string;
}

export default function GpaCalculator() {
  const [courses, setCourses] = useState<Course[]>([
    { id: 1, name: "Course 1", grade: "A", credits: "3" },
    { id: 2, name: "Course 2", grade: "B+", credits: "4" },
    { id: 3, name: "Course 3", grade: "A-", credits: "3" },
  ]);

  function updateCourse(id: number, field: keyof Course, value: string) {
    setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, [field]: value } : c)));
  }

  function addCourse() {
    setCourses((prev) => [
      ...prev,
      { id: Date.now(), name: `Course ${prev.length + 1}`, grade: "A", credits: "3" },
    ]);
  }

  function removeCourse(id: number) {
    setCourses((prev) => prev.filter((c) => c.id !== id));
  }

  const result = useMemo(() => {
    let totalPoints = 0;
    let totalCredits = 0;
    for (const course of courses) {
      const credits = parseFloat(course.credits) || 0;
      const points = GRADE_POINTS[course.grade] ?? 0;
      totalPoints += points * credits;
      totalCredits += credits;
    }
    if (totalCredits === 0) return null;
    return { gpa: totalPoints / totalCredits, totalCredits };
  }, [courses]);

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        {courses.map((course) => (
          <div key={course.id} className="grid grid-cols-[1fr_100px_90px_auto] items-center gap-2">
            <input
              value={course.name}
              onChange={(e) => updateCourse(course.id, "name", e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
              placeholder="Course name"
            />
            <select
              value={course.grade}
              onChange={(e) => updateCourse(course.id, "grade", e.target.value)}
              className="rounded-lg border border-slate-300 px-2 py-2 text-sm outline-none focus:border-blue-500"
            >
              {Object.keys(GRADE_POINTS).map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
            <input
              type="number"
              value={course.credits}
              onChange={(e) => updateCourse(course.id, "credits", e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
              placeholder="Credits"
            />
            <button
              type="button"
              onClick={() => removeCourse(course.id)}
              className="rounded-lg px-2 py-2 text-sm text-red-500 hover:bg-red-50"
              aria-label="Remove course"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={addCourse}
        className="rounded-lg border border-dashed border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:border-blue-400 hover:text-blue-600"
      >
        + Add course
      </button>

      {result ? (
        <ResultCard
          title="GPA Result"
          rows={[
            { label: "GPA (4.0 scale)", value: formatNumber(result.gpa, 3), emphasize: true },
            { label: "Total credits", value: formatNumber(result.totalCredits, 1) },
          ]}
        />
      ) : (
        <p className="text-sm text-slate-500">Add at least one course with credits to calculate GPA.</p>
      )}
    </div>
  );
}
