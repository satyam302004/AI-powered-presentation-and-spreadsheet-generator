"use client";

import type { OutputType } from "@/types";

interface OutputTypeSelectorProps {
  value: OutputType;
  onChange: (type: OutputType) => void;
}

export default function OutputTypeSelector({
  value,
  onChange,
}: OutputTypeSelectorProps) {
  return (
    <div className="flex gap-3">
      <button
        type="button"
        onClick={() => onChange("pptx")}
        className={`flex-1 relative px-5 py-4 rounded-2xl border text-left transition-all duration-300 ${
          value === "pptx"
            ? "border-volt/50 bg-volt/10 shadow-volt-sm"
            : "border-white/10 bg-white/5 hover:border-white/20"
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold transition-all ${
              value === "pptx" ? "bg-volt text-obsidian" : "bg-white/10 text-white/60"
            }`}
          >
            P
          </div>
          <div>
            <div className="font-semibold text-sm">PowerPoint</div>
            <div className="text-xs text-white/50 mt-0.5">.pptx</div>
          </div>
        </div>
        {value === "pptx" && (
          <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-volt flex items-center justify-center">
            <svg className="w-3 h-3 text-obsidian" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </button>

      <button
        type="button"
        onClick={() => onChange("xlsx")}
        className={`flex-1 relative px-5 py-4 rounded-2xl border text-left transition-all duration-300 ${
          value === "xlsx"
            ? "border-aurora/50 bg-aurora/10 shadow-aurora-glow"
            : "border-white/10 bg-white/5 hover:border-white/20"
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold transition-all ${
              value === "xlsx" ? "bg-aurora text-white" : "bg-white/10 text-white/60"
            }`}
          >
            E
          </div>
          <div>
            <div className="font-semibold text-sm">Excel</div>
            <div className="text-xs text-white/50 mt-0.5">.xlsx</div>
          </div>
        </div>
        {value === "xlsx" && (
          <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-aurora flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </button>
    </div>
  );
}
