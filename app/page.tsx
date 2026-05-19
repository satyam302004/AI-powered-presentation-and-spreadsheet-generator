"use client";

import { useState, useCallback } from "react";
import type { OutputType, AgentStep, PlanStructure, GenerateResponse } from "@/types";
import HeroOrbit from "@/components/HeroOrbit";
import OutputTypeSelector from "@/components/OutputTypeSelector";
import ExampleGoals from "@/components/ExampleGoals";
import AgentSteps from "@/components/AgentSteps";
import PlanPreview from "@/components/PlanPreview";
import ResultCard from "@/components/ResultCard";

type Phase = "input" | "planning" | "preview" | "generating" | "done";

export default function Home() {
  const [goal, setGoal] = useState("");
  const [additionalContext, setAdditionalContext] = useState("");
  const [outputType, setOutputType] = useState<OutputType>("pptx");
  const [phase, setPhase] = useState<Phase>("input");
  const [plan, setPlan] = useState<PlanStructure | null>(null);
  const [result, setResult] = useState<GenerateResponse | null>(null);
  const [steps, setSteps] = useState<AgentStep[]>([]);
  const [error, setError] = useState("");

  const addStep = useCallback((id: string, label: string) => {
    setSteps((prev) => [...prev, { id, label, status: "pending" }]);
  }, []);

  const updateStep = useCallback(
    (id: string, status: AgentStep["status"], duration?: number) => {
      setSteps((prev) =>
        prev.map((s) => (s.id === id ? { ...s, status, duration } : s))
      );
    },
    []
  );

  const handlePlan = async () => {
    if (!goal.trim()) return;

    setError("");
    setSteps([]);
    setPlan(null);
    setResult(null);
    setPhase("planning");

    addStep("analyze", "Analyzing your goal");
    addStep("plan", "Generating content structure");
    addStep("validate", "Validating plan");

    updateStep("analyze", "running");

    await new Promise((r) => setTimeout(r, 500));

    try {
      const res = await fetch("/api/plan-structure", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          goal: goal.trim(),
          outputType,
          additionalContext: additionalContext.trim() || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Failed to generate plan");

      updateStep("analyze", "done", 1.2);
      updateStep("plan", "running");

      await new Promise((r) => setTimeout(r, 400));

      setPlan(data.plan);
      updateStep("plan", "done", 0.8);
      updateStep("validate", "done", 0.3);
      setPhase("preview");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      updateStep("analyze", "error");
      setError(message);
      setPhase("input");
    }
  };

  const handleGenerate = async () => {
    if (!plan) return;

    setPhase("generating");
    setSteps([]);

    addStep("build", `Building ${outputType.toUpperCase()} file`);
    addStep("finalize", "Finalizing output");

    updateStep("build", "running");

    await new Promise((r) => setTimeout(r, 600));

    try {
      const endpoint =
        outputType === "pptx" ? "/api/generate-pptx" : "/api/generate-xlsx";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Failed to generate file");

      updateStep("build", "done", 1.5);
      updateStep("finalize", "running");

      await new Promise((r) => setTimeout(r, 300));

      setResult(data);
      updateStep("finalize", "done", 0.4);
      setPhase("done");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      updateStep("build", "error");
      setError(message);
      setPhase("preview");
    }
  };

  const handleSelectExample = (exampleGoal: string, exampleType: OutputType) => {
    setGoal(exampleGoal);
    setOutputType(exampleType);
    setAdditionalContext("");
    setError("");
  };

  const handleReset = () => {
    setGoal("");
    setAdditionalContext("");
    setPlan(null);
    setResult(null);
    setSteps([]);
    setError("");
    setPhase("input");
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      <HeroOrbit />

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-8 sm:py-12 lg:py-16">
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-volt/10 border border-volt/20 text-volt text-xs font-medium mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-volt animate-pulse" />
            AI-Powered
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
            <span className="text-white">Generate </span>
            <span className="text-volt">PPTX</span>
            <span className="text-white"> & </span>
            <span className="text-aurora">XLSX</span>
            <br />
            <span className="text-white/80">from plain language</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-white/40 max-w-xl mx-auto leading-relaxed">
            Describe what you need in natural language, and the AI will build
            professional presentations and spreadsheets in seconds.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {phase === "input" && (
            <div className="space-y-6 animate-fade-up">
              <div className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-card-gradient shadow-card">
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">
                      Output Type
                    </label>
                    <OutputTypeSelector value={outputType} onChange={setOutputType} />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">
                      What do you want to create?
                    </label>
                    <textarea
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      placeholder={
                        outputType === "pptx"
                          ? 'e.g. "Create a pitch deck for an AI startup seeking Series A funding"'
                          : 'e.g. "Generate a monthly sales report with regional breakdown"'
                      }
                      rows={3}
                      className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/20 text-sm resize-none focus:border-volt/40 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">
                      Additional Context{" "}
                      <span className="text-white/30 font-normal">(optional)</span>
                    </label>
                    <input
                      value={additionalContext}
                      onChange={(e) => setAdditionalContext(e.target.value)}
                      placeholder="e.g. Target audience, tone, specific data points..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/20 text-sm focus:border-white/20 transition-colors"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handlePlan}
                    disabled={!goal.trim()}
                    className="w-full py-3.5 rounded-xl bg-volt text-obsidian font-semibold text-sm hover:bg-volt/90 transition-all shadow-volt-glow disabled:opacity-30 disabled:cursor-not-allowed disabled:shadow-none"
                  >
                    Generate Plan
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs text-white/30 mb-3 text-center">
                  Or try one of these examples
                </p>
                <ExampleGoals onSelect={handleSelectExample} />
              </div>
            </div>
          )}

          {phase === "planning" && (
            <div className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-card-gradient shadow-card animate-fade-up">
              <h3 className="text-sm font-medium text-white/70 mb-4">
                AI is analyzing your request...
              </h3>
              <AgentSteps steps={steps} />
              {error && (
                <div className="mt-4 p-3 rounded-xl bg-plasma/10 border border-plasma/20 text-plasma text-sm">
                  {error}
                </div>
              )}
            </div>
          )}

          {phase === "preview" && plan && (
            <div className="space-y-4 animate-fade-up">
              <div className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-card-gradient shadow-card">
                <PlanPreview plan={plan} outputType={outputType} />
              </div>

              {(steps.length > 0 || error) && (
                <div className="p-4 rounded-xl border border-white/10 bg-card-gradient">
                  <AgentSteps steps={steps} />
                  {error && (
                    <div className="mt-3 p-3 rounded-xl bg-plasma/10 border border-plasma/20 text-plasma text-sm">
                      {error}
                    </div>
                  )}
                </div>
              )}

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleGenerate}
                  className="flex-1 py-3.5 rounded-xl bg-volt text-obsidian font-semibold text-sm hover:bg-volt/90 transition-all shadow-volt-glow"
                >
                  Generate {outputType === "pptx" ? "PPTX" : "XLSX"} File
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3.5 rounded-xl border border-white/10 text-white/60 text-sm hover:bg-white/5 transition-all"
                >
                  Start Over
                </button>
              </div>
            </div>
          )}

          {phase === "generating" && (
            <div className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-card-gradient shadow-card animate-fade-up">
              <h3 className="text-sm font-medium text-white/70 mb-4">
                Building your file...
              </h3>
              <AgentSteps steps={steps} />
              {error && (
                <div className="mt-4 p-3 rounded-xl bg-plasma/10 border border-plasma/20 text-plasma text-sm">
                  {error}
                </div>
              )}
            </div>
          )}

          {phase === "done" && result && (
            <div className="space-y-4">
              <ResultCard result={result} onReset={handleReset} />
              {steps.length > 0 && (
                <div className="p-4 rounded-xl border border-white/10 bg-card-gradient">
                  <AgentSteps steps={steps} />
                </div>
              )}
            </div>
          )}
        </div>

        <div className="mt-16 text-center">
          <p className="text-xs text-white/20">
            Powered by Groq AI · Built with Next.js 14
          </p>
        </div>
      </div>
    </main>
  );
}
