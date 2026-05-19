import type { ExampleGoal } from "@/types";

export function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 50);
}

export const EXAMPLE_GOALS: ExampleGoal[] = [
  {
    label: "Startup Pitch Deck",
    goal: "Create a pitch deck for an AI-powered SaaS startup seeking Series A funding",
    outputType: "pptx",
  },
  {
    label: "Monthly Sales Report",
    goal: "Generate a monthly sales report with regional breakdown and QoQ comparison",
    outputType: "xlsx",
  },
  {
    label: "Product Roadmap",
    goal: "Present a quarterly product roadmap with key milestones and feature releases",
    outputType: "pptx",
  },
  {
    label: "Budget Planning",
    goal: "Create an annual department budget with categories, actuals, and projections",
    outputType: "xlsx",
  },
  {
    label: "Marketing Strategy",
    goal: "Build a comprehensive marketing strategy deck for a product launch campaign",
    outputType: "pptx",
  },
  {
    label: "Inventory Tracker",
    goal: "Design an inventory management spreadsheet with stock levels and reorder alerts",
    outputType: "xlsx",
  },
];

export function getMimeType(outputType: "pptx" | "xlsx"): string {
  if (outputType === "pptx") {
    return "application/vnd.openxmlformats-officedocument.presentationml.presentation";
  }
  return "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
}
