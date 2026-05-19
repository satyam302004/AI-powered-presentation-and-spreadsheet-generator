"use client";

import type { AgentStep } from "@/types";
import { formatDuration } from "@/lib/utils";

interface AgentStepsProps {
  steps: AgentStep[];
}

const statusIcons: Record<string, string> = {
  pending: "○",
  running: "◉",
  done: "●",
  error: "✕",
};

const statusColors: Record<string, string> = {
  pending: "text-white/20",
  running: "text-volt animate-pulse",
  done: "text-volt",
  error: "text-plasma",
};

export default function AgentSteps({ steps }: AgentStepsProps) {
  if (steps.length === 0) return null;

  return (
    <div className="space-y-2">
      {steps.map((step, index) => (
        <div
          key={step.id}
          className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/5"
        >
          <span className={`text-lg ${statusColors[step.status]}`}>
            {statusIcons[step.status]}
          </span>
          <span
            className={`text-sm flex-1 ${
              step.status === "pending" ? "text-white/30" : "text-white/80"
            }`}
          >
            {step.label}
          </span>
          {step.duration !== undefined && step.status === "done" && (
            <span className="text-xs text-white/40 font-mono">
              {formatDuration(step.duration)}
            </span>
          )}
          {step.status === "running" && (
            <span className="text-xs text-volt font-mono">working...</span>
          )}
          {index < steps.length - 1 && step.status === "done" && (
            <svg
              className="w-4 h-4 text-volt/60"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
