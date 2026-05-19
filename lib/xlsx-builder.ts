import * as XLSX from "xlsx";
import type { PlanStructure, SheetPlan } from "@/types";

const HEADER_COLOR = "1A56DB";
const HEADER_FONT_COLOR = "FFFFFF";
const ALT_ROW_COLOR = "F3F4F6";

function buildSheet(ws: XLSX.WorkSheet, sheet: SheetPlan) {
  const headerRow = sheet.headers;
  XLSX.utils.sheet_add_aoa(ws, [headerRow], { origin: "A1" });

  if (sheet.rows.length > 0) {
    XLSX.utils.sheet_add_aoa(ws, sheet.rows, { origin: "A2" });
  }

  const range = XLSX.utils.decode_range(ws["!ref"] || "A1");
  const colCount = range.e.c + 1;
  const rowCount = range.e.r + 1;

  for (let col = 0; col < colCount; col++) {
    const cellAddress = XLSX.utils.encode_cell({ r: 0, c: col });
    const cell = ws[cellAddress];
    if (cell) {
      cell.s = {
        fill: { fgColor: { rgb: HEADER_COLOR } },
        font: { bold: true, color: { rgb: HEADER_FONT_COLOR }, sz: 11 },
        alignment: { horizontal: "center", vertical: "center" },
        border: {
          bottom: { style: "thin", color: { rgb: "CCCCCC" } },
        },
      };
    }
  }

  for (let row = 1; row < rowCount; row++) {
    for (let col = 0; col < colCount; col++) {
      const cellAddress = XLSX.utils.encode_cell({ r: row, c: col });
      const cell = ws[cellAddress];
      if (cell) {
        cell.s = {
          font: { sz: 10 },
          alignment: { vertical: "center" },
          border: {
            bottom: { style: "thin", color: { rgb: "EEEEEE" } },
          },
        };

        if (row % 2 === 0) {
          cell.s.fill = { fgColor: { rgb: ALT_ROW_COLOR } };
        }
      }
    }
  }

  const colWidths = headerRow.map((h) => ({
    wch: Math.max(h.length + 4, 14),
  }));
  ws["!cols"] = colWidths;

  if (sheet.totals && rowCount > 1) {
    const totalRow = rowCount;
    const lastCol = XLSX.utils.encode_cell({ r: totalRow, c: 0 });
    ws[lastCol] = {
      t: "s",
      v: "Total",
      s: {
        font: { bold: true, sz: 10 },
        fill: { fgColor: { rgb: "E5E7EB" } },
        alignment: { vertical: "center" },
      },
    };

    for (let col = 1; col < colCount; col++) {
      const cellAddress = XLSX.utils.encode_cell({ r: totalRow, c: col });
      const sumFormula = `SUM(${XLSX.utils.encode_cell({ r: 1, c: col })}:${XLSX.utils.encode_cell({ r: rowCount - 1, c: col })})`;
      ws[cellAddress] = {
        t: "n",
        f: sumFormula,
        s: {
          font: { bold: true, sz: 10 },
          fill: { fgColor: { rgb: "E5E7EB" } },
          alignment: { vertical: "center" },
          numFmt: '#,##0',
        },
      };
    }

    ws["!ref"] = XLSX.utils.encode_range({
      s: { r: 0, c: 0 },
      e: { r: totalRow, c: colCount - 1 },
    });
  }
}

export async function generateXlsx(plan: PlanStructure): Promise<Buffer> {
  const wb = XLSX.utils.book_new();

  const sheets = plan.sheets || [];

  for (const sheet of sheets) {
    const ws = XLSX.utils.aoa_to_sheet([]);
    buildSheet(ws, sheet);
    XLSX.utils.book_append_sheet(wb, ws, sheet.name.slice(0, 31));
  }

  const buffer = XLSX.write(wb, { type: "buffer", bookType: "xlsx" });
  return buffer as Buffer;
}
