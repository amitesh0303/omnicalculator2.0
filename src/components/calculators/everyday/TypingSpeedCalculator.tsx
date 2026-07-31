"use client";

import { useCallback, useMemo, useState, useRef } from "react";
import { ResultCard } from "@/components/ui/ResultCard";
import { formatNumber } from "@/lib/format";

const SAMPLE_TEXT = "The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs. How vexingly quick daft zebras jump.";

export default function TypingSpeedCalculator() {
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [input, setInput] = useState("");
  const [startTime, setStartTime] = useState(0);
  const [endTime, setEndTime] = useState(0);

  const inputRef = useRef<HTMLTextAreaElement>(null);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    if (!started) {
      setStarted(true);
      setStartTime(Date.now());
    }
    setInput(value);
    if (value.length >= SAMPLE_TEXT.length) {
      setEndTime(Date.now());
      setFinished(true);
    }
  }, [started]);

  const reset = useCallback(() => {
    setStarted(false);
    setFinished(false);
    setInput("");
    setStartTime(0);
    setEndTime(0);
    inputRef.current?.focus();
  }, []);

  const result = useMemo(() => {
    if (!finished || endTime <= startTime) return null;

    const timeSeconds = (endTime - startTime) / 1000;
    const timeMinutes = timeSeconds / 60;
    const words = SAMPLE_TEXT.split(/\s+/).length;
    const wpm = words / timeMinutes;

    // Calculate accuracy
    let correct = 0;
    for (let i = 0; i < Math.min(input.length, SAMPLE_TEXT.length); i++) {
      if (input[i] === SAMPLE_TEXT[i]) correct++;
    }
    const accuracy = (correct / SAMPLE_TEXT.length) * 100;

    return { wpm, accuracy, timeSeconds };
  }, [finished, startTime, endTime, input]);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-2 text-sm font-semibold text-slate-800">Type this text:</h3>
        <p className="rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-sm text-slate-700 leading-relaxed">
          {SAMPLE_TEXT}
        </p>
      </div>

      <textarea
        ref={inputRef}
        value={input}
        onChange={handleChange}
        disabled={finished}
        placeholder="Start typing here..."
        rows={4}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-mono text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
      />

      {result ? (
        <>
          <ResultCard
            title="Your typing speed"
            rows={[
              { label: "Words per minute (WPM)", value: formatNumber(result.wpm, 0), emphasize: true },
              { label: "Accuracy", value: `${formatNumber(result.accuracy, 1)}%` },
              { label: "Time taken", value: `${formatNumber(result.timeSeconds, 1)} seconds` },
            ]}
          />
          <button
            type="button"
            onClick={reset}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Try again
          </button>
        </>
      ) : (
        <p className="text-sm text-slate-500">
          {started ? "Keep typing..." : "Start typing in the box above to begin the test."}
        </p>
      )}
    </div>
  );
}
