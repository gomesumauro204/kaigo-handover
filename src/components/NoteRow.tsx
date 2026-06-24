import { useState } from 'react';
import type { HandoverNote, Priority, Shift, Status } from '../types';
import { STATUSES } from '../types';

interface NoteRowProps {
  note: HandoverNote;
  onDelete: (id: number) => void;
  onConfirm: (id: number) => void;
  onStatusChange: (id: number, status: Status) => void;
}

const PRIORITY_STYLE: Record<Priority, { bar: string; badge: string; label: string }> = {
  urgent:    { bar: '#dc2626', badge: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300',    label: '緊急' },
  important: { bar: '#b45309', badge: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300', label: '重要' },
  normal:    { bar: '#374151', badge: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',   label: '通常' },
};

const STATUS_STYLE: Record<Status, string> = {
  unconfirmed: 'bg-red-50 text-red-700 border border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800',
  confirmed:   'bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800',
  in_progress: 'bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800',
  completed:   'bg-green-50 text-green-700 border border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800',
};

const SHIFT_LABEL: Record<Shift, string> = { morning: '早番', afternoon: '遅番', night: '夜勤' };

export function NoteRow({ note, onDelete, onConfirm, onStatusChange }: NoteRowProps) {
  const [expanded, setExpanded] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);

  const p = PRIORITY_STYLE[note.priority];
  const dateLabel = new Date(note.date + 'T12:00:00').toLocaleDateString('ja-JP', {
    month: '2-digit', day: '2-digit', weekday: 'short',
  });

  return (
    <>
      {/* メイン行 */}
      <tr
        className="cursor-pointer hover:bg-surface-overlay transition-colors"
        onClick={() => setExpanded((v) => !v)}
      >
        {/* 優先度インジケーター */}
        <td className="pl-0 pr-3 py-3.5 w-20">
          <div className="flex items-center gap-2">
            <div className="w-1 h-8 rounded-sm shrink-0" style={{ backgroundColor: p.bar }} />
            <span className={`text-xs font-semibold px-1.5 py-0.5 rounded ${p.badge}`}>
              {p.label}
            </span>
          </div>
        </td>

        {/* 利用者名 */}
        <td className="px-3 py-3.5">
          <span className="font-semibold text-base">{note.residentName} 様</span>
          <p className="text-xs text-muted mt-0.5 line-clamp-1 sm:hidden">{note.content}</p>
        </td>

        {/* シフト */}
        <td className="px-3 py-3.5 hidden sm:table-cell w-16 text-sm text-muted">
          {SHIFT_LABEL[note.shift]}
        </td>

        {/* 日付 */}
        <td className="px-3 py-3.5 hidden md:table-cell w-28 text-sm text-muted tabular-nums">
          {dateLabel}
        </td>

        {/* ステータス */}
        <td className="px-3 py-3.5 w-28">
          <span className={`text-xs font-semibold px-2 py-1 rounded ${STATUS_STYLE[note.status]}`}>
            {STATUSES.find((s) => s.value === note.status)?.label}
          </span>
        </td>

        {/* 担当者 */}
        <td className="px-3 py-3.5 hidden lg:table-cell text-sm text-muted">
          {note.author}
        </td>

        {/* 展開アイコン */}
        <td className="pl-3 pr-4 py-3.5 w-8 text-right">
          <svg
            className={`h-4 w-4 text-muted transition-transform duration-200 ml-auto ${expanded ? 'rotate-180' : ''}`}
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </td>
      </tr>

      {/* 展開行：詳細・アクション */}
      {expanded && (
        <tr className="bg-surface-overlay">
          <td colSpan={7} className="px-6 py-4">
            {/* 申し送り内容 */}
            <div className="mb-4">
              <p className="text-xs font-semibold text-muted uppercase tracking-wide mb-1">申し送り内容</p>
              <p className="text-sm leading-relaxed whitespace-pre-wrap border-l-2 pl-3"
                style={{ borderColor: p.bar }}>
                {note.content}
              </p>
            </div>

            {/* 確認状況 */}
            <div className="mb-4">
              <p className="text-xs font-semibold text-muted uppercase tracking-wide mb-1">確認状況</p>
              {note.confirmations.length === 0 ? (
                <p className="text-sm text-muted">未確認</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {note.confirmations.map((c, i) => (
                    <span key={i} className="text-xs bg-surface-raised border border-border px-2 py-1 rounded">
                      {c.name}
                      <span className="text-muted">
                        {new Date(c.confirmedAt).toLocaleString('ja-JP', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* アクションボタン */}
            <div className="flex flex-wrap gap-2 items-center pt-2"
              style={{ borderTop: '1px solid var(--color-border)' }}>

              {/* 確認ボタン */}
              <button
                onClick={(e) => { e.stopPropagation(); onConfirm(note.id); }}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded
                           bg-surface-raised border border-border hover:bg-primary-50 hover:border-primary-500
                           transition-colors"
                style={{ color: 'var(--color-primary-600)' }}>
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                確認済みにする
              </button>

              {/* ステータス変更 */}
              <div className="relative">
                <button
                  onClick={(e) => { e.stopPropagation(); setStatusOpen((v) => !v); }}
                  className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded
                             bg-surface-raised border border-border hover:bg-surface-overlay transition-colors text-muted">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h8m-8 6h16" />
                  </svg>
                  状態を変更
                </button>
                {statusOpen && (
                  <div className="absolute left-0 top-full mt-1 z-10 bg-surface-raised border border-border rounded shadow-lg min-w-32"
                    onClick={(e) => e.stopPropagation()}>
                    {STATUSES.map((s) => (
                      <button key={s.value}
                        onClick={() => { onStatusChange(note.id, s.value); setStatusOpen(false); }}
                        className={`w-full text-left px-4 py-2.5 text-sm hover:bg-surface-overlay transition-colors
                          ${note.status === s.value ? 'font-semibold text-foreground' : 'text-muted'}`}>
                        {s.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* 削除 */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (confirmDelete) { onDelete(note.id); }
                  else { setConfirmDelete(true); setTimeout(() => setConfirmDelete(false), 3000); }
                }}
                className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded
                           border transition-colors ml-auto
                           ${confirmDelete
                             ? 'bg-red-600 text-white border-red-600'
                             : 'bg-surface-raised border-border text-muted hover:text-red-600 hover:border-red-300'}`}>
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                {confirmDelete ? '削除確認' : '削除'}
              </button>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
