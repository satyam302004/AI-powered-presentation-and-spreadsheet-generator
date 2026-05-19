"use client";

import type { PlanStructure } from "@/types";

interface PlanPreviewProps {
  plan: PlanStructure;
  outputType: "pptx" | "xlsx";
}

export default function PlanPreview({ plan, outputType }: PlanPreviewProps) {
  return (
    <div className="space-y-4 animate-fade-up">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-1 h-8 rounded-full bg-volt" />
        <div>
          <h3 className="text-lg font-semibold text-white">{plan.title}</h3>
          <p className="text-sm text-white/50">{plan.description}</p>
        </div>
      </div>

      {outputType === "pptx" && plan.slides && (
        <div className="space-y-3">
          {plan.slides.map((slide, index) => (
            <div
              key={index}
              className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-colors"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-6 rounded-md bg-volt/20 text-volt text-xs font-bold flex items-center justify-center">
                  {index + 1}
                </span>
                <span className="font-medium text-white/90 text-sm">
                  {slide.title}
                </span>
                {slide.layout && (
                  <span className="ml-auto text-[10px] uppercase tracking-wider text-white/30 font-mono">
                    {slide.layout}
                  </span>
                )}
              </div>
              {slide.subtitle && (
                <p className="text-xs text-white/50 mb-2 ml-8">{slide.subtitle}</p>
              )}
              <ul className="space-y-1 ml-8">
                {slide.content.map((item, i) => (
                  <li
                    key={i}
                    className="text-xs text-white/60 flex items-start gap-2"
                  >
                    <span className="text-volt/60 mt-0.5">•</span>
                    {item}
                  </li>
                ))}
              </ul>
              {slide.notes && (
                <p className="text-[10px] text-white/30 italic mt-2 ml-8 border-l border-white/10 pl-3">
                  {slide.notes}
                </p>
              )}
            </div>
          ))}
          <p className="text-xs text-white/30 text-right">
            {plan.slides.length} slide{plan.slides.length !== 1 ? "s" : ""} ·{" "}
            Est. {plan.estimatedTime} min
          </p>
        </div>
      )}

      {outputType === "xlsx" && plan.sheets && (
        <div className="space-y-3">
          {plan.sheets.map((sheet, index) => (
            <div
              key={index}
              className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-colors"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="w-6 h-6 rounded-md bg-aurora/20 text-aurora text-xs font-bold flex items-center justify-center">
                  {index + 1}
                </span>
                <span className="font-medium text-white/90 text-sm">
                  {sheet.name}
                </span>
                {sheet.totals && (
                  <span className="ml-auto text-[10px] uppercase tracking-wider text-aurora/60 font-mono">
                    + totals
                  </span>
                )}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr>
                      {sheet.headers.map((header, i) => (
                        <th
                          key={i}
                          className="text-left px-3 py-2 text-white/70 font-medium bg-white/5 border-b border-white/10 whitespace-nowrap"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sheet.rows.slice(0, 5).map((row, i) => (
                      <tr key={i}>
                        {row.map((cell, j) => (
                          <td
                            key={j}
                            className="px-3 py-1.5 text-white/50 border-b border-white/5 whitespace-nowrap"
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                    {sheet.rows.length > 5 && (
                      <tr>
                        <td
                          colSpan={sheet.headers.length}
                          className="px-3 py-2 text-white/30 text-center"
                        >
                          + {sheet.rows.length - 5} more rows
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
          <p className="text-xs text-white/30 text-right">
            {plan.sheets.length} sheet{plan.sheets.length !== 1 ? "s" : ""} ·{" "}
            Est. {plan.estimatedTime} min
          </p>
        </div>
      )}
    </div>
  );
}
