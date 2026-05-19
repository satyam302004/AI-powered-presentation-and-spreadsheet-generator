import { NextResponse } from "next/server";
import { generatePptx } from "@/lib/pptx-builder";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { plan } = body;

    if (!plan || !plan.slides) {
      return NextResponse.json(
        { error: "Valid plan with slides is required" },
        { status: 400 }
      );
    }

    const buffer = await generatePptx(plan);

    const safeName = plan.title
      .replace(/[^a-zA-Z0-9]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .toLowerCase()
      .slice(0, 50) || "presentation";

    const timestamp = Date.now();
    const fileName = `${safeName}-${timestamp}.pptx`;

    return NextResponse.json({
      success: true,
      fileName,
      fileBase64: Buffer.from(buffer).toString("base64"),
      mimeType:
        "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      stats: {
        slides: plan.slides.length,
        generatedAt: new Date().toISOString(),
      },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to generate PPTX";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
