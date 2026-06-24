import { useState } from 'react';
import type { HandoverNote } from '../types';
import { storage } from '../lib/storage';

interface ExportBarProps {
  notes: HandoverNote[];
}

export function ExportBar({ notes }: ExportBarProps) {
  const [copied, setCopied] = useState(false);

  const downloadCSV = () => {
    const csv = storage.toCSV(notes);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const date = new Date().toLocaleDateString('ja-JP', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\//g, '');
    a.href = url;
    a.download = `申し送り_${date}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyText = async () => {
    const text = storage.toText(notes);
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (notes.length === 0) return null;

  return (
    <div className="flex items-center justify-between mb-3 no-print">
      <p className="text-sm text-muted">{notes.length}件を表示</p>
      <div className="flex gap-2">
        <button
          onClick={copyText}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium
                     border border-border rounded hover:bg-surface-overlay transition-colors text-muted"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
          {copied ? 'コピーしました' : 'テキストでコピー'}
        </button>
        <button
          onClick={downloadCSV}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium
                     border border-border rounded hover:bg-surface-overlay transition-colors text-muted"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          CSVダウンロード
        </button>
      </div>
    </div>
  );
}
