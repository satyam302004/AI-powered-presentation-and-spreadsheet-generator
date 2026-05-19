export type OutputType = "pptx" | "xlsx";

export interface SlidePlan {
  title: string;
  subtitle?: string;
  content: string[];
  notes?: string;
  layout?: "title" | "content" | "two-column" | "section-header";
}

export interface SheetPlan {
  name: string;
  headers: string[];
  rows: string[][];
  totals?: boolean;
  chartType?: "none" | "bar" | "pie";
}

export interface PlanStructure {
  title: string;
  description: string;
  slides?: SlidePlan[];
  sheets?: SheetPlan[];
  estimatedTime: number;
}

export interface PlanResponse {
  plan: PlanStructure;
  outputType: OutputType;
  estimatedTime: number;
}

export interface GenerateRequest {
  plan: PlanStructure;
}

export interface GenerateResponse {
  success: boolean;
  fileName: string;
  fileBase64: string;
  mimeType: string;
  stats: {
    slides?: number;
    sheets?: number;
    generatedAt: string;
  };
}

export interface AgentStep {
  id: string;
  label: string;
  status: "pending" | "running" | "done" | "error";
  duration?: number;
}

export interface ExampleGoal {
  label: string;
  goal: string;
  outputType: OutputType;
}
