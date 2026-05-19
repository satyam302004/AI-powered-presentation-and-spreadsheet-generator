import PptxGenJS from "pptxgenjs";
import type { PlanStructure, SlidePlan } from "@/types";

const COLORS = {
  primary: "1A56DB",
  secondary: "7C3AED",
  accent: "06B6D4",
  dark: "111827",
  gray: "6B7280",
  light: "F3F4F6",
  white: "FFFFFF",
};

function applySlideLayout(
  pres: PptxGenJS,
  slide: PptxGenJS.Slide,
  plan: SlidePlan,
  index: number,
  total: number
) {
  const layout = plan.layout || "content";

  slide.background = { fill: COLORS.white };

  slide.addShape(pres.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 10,
    h: 0.06,
    fill: { color: COLORS.primary },
  });

  if (layout === "title") {
    slide.addText(plan.title, {
      x: 0.8,
      y: 1.5,
      w: 8.4,
      h: 1.2,
      fontSize: 36,
      fontFace: "Arial",
      color: COLORS.dark,
      bold: true,
    });

    if (plan.subtitle) {
      slide.addText(plan.subtitle, {
        x: 0.8,
        y: 2.9,
        w: 8.4,
        h: 0.8,
        fontSize: 18,
        fontFace: "Arial",
        color: COLORS.gray,
      });
    }
  } else if (layout === "section-header") {
    slide.addShape(pres.ShapeType.rect, {
      x: 0,
      y: 1.5,
      w: 10,
      h: 3,
      fill: { color: COLORS.primary },
    });

    slide.addText(plan.title, {
      x: 0.8,
      y: 2,
      w: 8.4,
      h: 1,
      fontSize: 32,
      fontFace: "Arial",
      color: COLORS.white,
      bold: true,
    });

    if (plan.subtitle) {
      slide.addText(plan.subtitle, {
        x: 0.8,
        y: 3.1,
        w: 8.4,
        h: 0.6,
        fontSize: 16,
        fontFace: "Arial",
        color: "CBD5E1",
      });
    }
  } else if (layout === "two-column") {
    slide.addText(plan.title, {
      x: 0.8,
      y: 0.4,
      w: 8.4,
      h: 0.8,
      fontSize: 24,
      fontFace: "Arial",
      color: COLORS.dark,
      bold: true,
    });

    const mid = Math.ceil(plan.content.length / 2);
    const col1 = plan.content.slice(0, mid);
    const col2 = plan.content.slice(mid);

    slide.addText(
      col1.map((item) => ({ text: `• ${item}`, options: { fontSize: 14, fontFace: "Arial", color: COLORS.dark, spacing: 8 } })),
      {
        x: 0.8,
        y: 1.5,
        w: 3.8,
        h: 3.5,
        valign: "top",
      }
    );

    slide.addText(
      col2.map((item) => ({ text: `• ${item}`, options: { fontSize: 14, fontFace: "Arial", color: COLORS.dark, spacing: 8 } })),
      {
        x: 5.2,
        y: 1.5,
        w: 3.8,
        h: 3.5,
        valign: "top",
      }
    );
  } else {
    slide.addText(plan.title, {
      x: 0.8,
      y: 0.4,
      w: 8.4,
      h: 0.8,
      fontSize: 24,
      fontFace: "Arial",
      color: COLORS.dark,
      bold: true,
    });

    if (plan.subtitle) {
      slide.addText(plan.subtitle, {
        x: 0.8,
        y: 1.2,
        w: 8.4,
        h: 0.5,
        fontSize: 14,
        fontFace: "Arial",
        color: COLORS.gray,
      });
    }

    slide.addText(
      plan.content.map((item) => ({ text: `• ${item}`, options: { fontSize: 14, fontFace: "Arial", color: COLORS.dark, spacing: 8 } })),
      {
        x: 0.8,
        y: 1.9,
        w: 8.4,
        h: 3,
        valign: "top",
      }
    );
  }

  slide.addText(`${index + 1} / ${total}`, {
    x: 8.5,
    y: 5.2,
    w: 1,
    h: 0.4,
    fontSize: 10,
    fontFace: "Arial",
    color: COLORS.gray,
    align: "right",
  });

  if (plan.notes) {
    slide.addNotes(plan.notes);
  }
}

export async function generatePptx(plan: PlanStructure): Promise<Buffer> {
  const pres = new PptxGenJS();
  pres.defineLayout({ name: "WIDE", width: 10, height: 5.625 });
  pres.layout = "WIDE";

  pres.author = "AI File Agent";
  pres.title = plan.title;
  pres.subject = plan.description;

  const slides = plan.slides || [];

  for (let i = 0; i < slides.length; i++) {
    const slide = pres.addSlide();
    applySlideLayout(pres, slide, slides[i], i, slides.length);
  }

  const buffer = await pres.write({ outputType: "nodebuffer" });
  return buffer as Buffer;
}
