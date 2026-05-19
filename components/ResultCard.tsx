"use client";

import { saveAs } from "file-saver";
import type { GenerateResponse } from "@/types";

interface ResultCardProps {
  result: GenerateResponse;
  onReset: () => void;
}

export default function ResultCard({ result, onReset }: ResultCardProps) {
  const handleDownload = () => {
    const byteCharacters = atob(result.fileBase64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: result.mimeType });
    saveAs(blob, result.fileName);
  };

  return (
    <div className="animate-fade-up">
      <div className="p-8 rounded-2xl border border-volt/20 bg-volt/[0.03] text-center">
        <div className="w-16 h-16 rounded-full bg-volt/20 flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-volt"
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
        </div>

        <h3 className="text-xl font-semibold text-white mb-2">File Generated!</h3>
        <p className="text-sm text-white/50 mb-1">{result.fileName}</p>

        <div className="flex items-center justify-center gap-4 my-4">
          {result.stats.slides !== undefined && (
            <div className="text-center">
              <div className="text-2xl font-bold text-volt">{result.stats.slides}</div>
              <div className="text-xs text-white/40">Slides</div>
            </div>
          )}
          {result.stats.sheets !== undefined && (
            <div className="text-center">
              <div className="text-2xl font-bold text-aurora">{result.stats.sheets}</div>
              <div className="text-xs text-white/40">Sheets</div>
            </div>
          )}
          <div className="text-center">
            <div className="text-2xl font-bold text-white/70">✓</div>
            <div className="text-xs text-white/40">Ready</div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 mt-6">
          <button
            type="button"
            onClick={handleDownload}
            className="px-6 py-3 rounded-xl bg-volt text-obsidian font-semibold text-sm hover:bg-volt/90 transition-all shadow-volt-glow"
          >
            Download File
          </button>
          <button
            type="button"
            onClick={onReset}
            className="px-6 py-3 rounded-xl border border-white/10 text-white/70 text-sm hover:bg-white/5 transition-all"
          >
            Generate New
          </button>
        </div>
      </div>
    </div>
  );
}
