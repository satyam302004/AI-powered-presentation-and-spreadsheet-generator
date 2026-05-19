"use client";

import { EXAMPLE_GOALS } from "@/lib/utils";
import type { OutputType } from "@/types";

interface ExampleGoalsProps {
  onSelect: (goal: string, type: OutputType) => void;
}

export default function ExampleGoals({ onSelect }: ExampleGoalsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {EXAMPLE_GOALS.map((example, index) => (
        <button
          key={index}
          type="button"
          onClick={() => onSelect(example.goal, example.outputType)}
          className="group text-left px-4 py-3.5 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/20 transition-all duration-200"
        >
          <div className="flex items-center gap-2.5">
            <span
              className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                example.outputType === "pptx"
                  ? "bg-volt/20 text-volt"
                  : "bg-aurora/20 text-aurora"
              }`}
            >
              {example.outputType === "pptx" ? "P" : "E"}
            </span>
            <span className="text-sm text-white/70 group-hover:text-white/90 transition-colors">
              {example.label}
            </span>
          </div>
          <p className="text-xs text-white/40 mt-2 line-clamp-2 leading-relaxed">
            {example.goal}
          </p>
        </button>
      ))}
    </div>
  );
}
