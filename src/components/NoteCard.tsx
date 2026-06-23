import { useState } from 'react';
import type { HandoverNote, Priority, Shift } from '../types';
import { SHIFTS, PRIORITIES } from '../types';

interface NoteCardProps {
  note: HandoverNote;
  onDelete: (id: number) => void;
}

const shiftStyle: Record<Shift, string> = {
  morning: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
  afternoon: 'bg-orange-500/10 text-orange-600 dark:text-orange-400',
  night: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
};

const priorityStyle: Record<Priority, { card: string; badge: string }> = {
  urgent: {
    card: 'border-red-500/40 bg-red-500/5',
    badge: 'bg-red-500/15 text-red-600 dark:text-red-400',
  },
  important: {
    card: 'border-amber-500/40 bg-amber-500/5',
    badge: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
  },
  normal: {
    card: 'border-border bg-surface-raised',
    badge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  },
};

export function NoteCard({ note, onDelete }: NoteCardProps) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  const shift = SHIFTS.find((s) => s.value === note.shift)!;
  const priority = PRIORITIES.find((p) => p.value === note.priority)!;
  const style = priorityStyle[note.priority];

  const date = new Date(note.date + 'T12:00:00').toLocaleDateString('ja-JP', {
    month: 'short', day: 'numeric', weekday: 'short',
  });

  return (
    <article className={`group rounded-2xl border p-4 sm:p-5 transition-all duration-200 ${style.card}`}>
      {/* ヘッダー行 */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          {/* 優先度バッジ */}
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${style.badge}`}>
            {note.priority === 'urgent' && '🚨 '}
            {note.priority === 'important' && '⚠️ '}
            {priority.label}
          </span>
          {/* シフトバッジ */}
          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${shiftStyle[note.shift]}`}>
            {shift.emoji} {shift.label}
          </span>
          {/* 日付 */}
          <span className="text-xs text-muted">{date}</span>
        </div>

        {/* 削除ボタン */}
        <button
          onClick={() => {
            if (confirmDelete) { onDelete(note.id); }
            else { setConfirmDelete(true); }
          }}
          onBlur={() => setTimeout(() => setConfirmDelete(false), 150)}
          aria-label="削除"
          className={`shrink-0 flex items-center justify-center rounded-lg text-xs px-2 h-8
                      transition-colors print:hidden
                      opacity-0 group-hover:opacity-100 focus:opacity-100
                      max-sm:opacity-100
                      ${confirmDelete
                        ? 'bg-red-500/10 text-red-500 font-medium'
                        : 'w-8 text-muted hover:text-red-500 hover:bg-red-500/10'}`}
        >
          {confirmDelete ? '確認' : (
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          )}
        </button>
      </div>

      {/* 利用者名 */}
      <p className="font-bold text-lg leading-tight mb-2">{note.residentName} 様</p>

      {/* 申し送り内容 */}
      <p className="text-sm leading-relaxed whitespace-pre-wrap text-foreground/90">{note.content}</p>

      {/* フッター */}
      <div className="mt-3 pt-3 border-t border-border/50 flex items-center justify-between">
        <span className="text-xs text-muted">担当: {note.author}</span>
        <span className="text-xs text-muted tabular-nums">
          {new Date(note.createdAt).toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })} 記録
        </span>
      </div>
    </article>
  );
}
