import { NextResponse } from "next/server";
import { generateXlsx } from "@/lib/xlsx-builder";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { plan } = body;

    if (!plan || !plan.sheets) {
      return NextResponse.json(
        { error: "Valid plan with sheets is required" },
        { status: 400 }
      );
    }

    const buffer = await generateXlsx(plan);

    const safeName = plan.title
      .replace(/[^a-zA-Z0-9]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .toLowerCase()
      .slice(0, 50) || "spreadsheet";

    const timestamp = Date.now();
    const fileName = `${safeName}-${timestamp}.xlsx`;

    return NextResponse.json({
      success: true,
      fileName,
      fileBase64: Buffer.from(buffer).toString("base64"),
      mimeType:
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      stats: {
        sheets: plan.sheets.length,
        generatedAt: new Date().toISOString(),
      },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to generate XLSX";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
