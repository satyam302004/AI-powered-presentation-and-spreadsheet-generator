import { NextResponse } from "next/server";
import { planStructure } from "@/lib/groq";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { goal, outputType, additionalContext } = body;

    if (!goal || !outputType) {
      return NextResponse.json(
        { error: "Goal and outputType are required" },
        { status: 400 }
      );
    }

    if (outputType !== "pptx" && outputType !== "xlsx") {
      return NextResponse.json(
        { error: "outputType must be 'pptx' or 'xlsx'" },
        { status: 400 }
      );
    }

    const plan = await planStructure(goal, outputType, additionalContext);

    return NextResponse.json({
      plan,
      outputType,
      estimatedTime: plan.estimatedTime || 10,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to generate plan";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
