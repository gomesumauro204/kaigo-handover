import { useEffect, useRef, useState } from 'react';
import type { Priority, Shift } from '../types';
import { SHIFTS, PRIORITIES } from '../types';
import type { NoteInput } from '../lib/storage';

interface NoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (input: NoteInput) => void;
}

function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function NoteModal({ isOpen, onClose, onSave }: NoteModalProps) {
  const [residentName, setResidentName] = useState('');
  const [date, setDate] = useState(today);
  const [shift, setShift] = useState<Shift>('morning');
  const [content, setContent] = useState('');
  const [priority, setPriority] = useState<Priority>('normal');
  const [author, setAuthor] = useState(() => localStorage.getItem('kaigo-author') ?? '');
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setResidentName('');
      setDate(today());
      setShift('morning');
      setContent('');
      setPriority('normal');
      setError(null);
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [isOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!residentName.trim()) { setError('利用者名を入力してください'); return; }
    if (!content.trim()) { setError('申し送り内容を入力してください'); return; }
    if (!author.trim()) { setError('担当者名を入力してください'); return; }
    localStorage.setItem('kaigo-author', author.trim());
    onSave({ residentName: residentName.trim(), date, shift, content: content.trim(), priority, author: author.trim() });
    onClose();
  };

  if (!isOpen) return null;

  const priorityColors: Record<Priority, string> = {
    normal: 'border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
    important: 'border-amber-500 bg-amber-500/10 text-amber-700 dark:text-amber-400',
    urgent: 'border-red-500 bg-red-500/10 text-red-700 dark:text-red-400',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
        onClick={onClose} />
      <div className="relative w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl
                      bg-surface-raised border border-border shadow-2xl
                      animate-[slideUp_0.25s_ease-out] max-h-[92dvh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <div className="p-5 sm:p-6">
            <h2 id="modal-title" className="text-lg font-bold mb-5">申し送りを記録</h2>

            {/* 利用者名 */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-muted mb-1.5">利用者名</label>
              <input ref={inputRef} type="text" value={residentName}
                onChange={(e) => setResidentName(e.target.value)}
                placeholder="例: 山田 花子"
                className="w-full rounded-xl border border-border bg-surface px-4 py-3
                           text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-colors" />
            </div>

            {/* 日付 & シフト */}
            <div className="flex gap-3 mb-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-muted mb-1.5">日付</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-border bg-surface px-4 py-3
                             text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20
                             transition-colors text-foreground" />
              </div>
              <div>
                <label className="block text-sm font-medium text-muted mb-1.5">シフト</label>
                <div className="flex gap-1.5">
                  {SHIFTS.map((s) => (
                    <button key={s.value} type="button" onClick={() => setShift(s.value)}
                      className={`px-3 py-3 rounded-xl text-sm font-medium transition-all border-2
                        ${shift === s.value
                          ? 'border-brand-500 bg-brand-500/10 text-brand-600 dark:text-brand-400'
                          : 'border-transparent bg-surface-overlay text-muted hover:text-foreground'}`}>
                      {s.emoji}<br />
                      <span className="text-xs">{s.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 優先度 */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-muted mb-1.5">優先度</label>
              <div className="flex gap-2">
                {PRIORITIES.map((p) => (
                  <button key={p.value} type="button" onClick={() => setPriority(p.value)}
                    className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all
                      ${priority === p.value ? priorityColors[p.value] : 'border-transparent bg-surface-overlay text-muted hover:text-foreground'}`}>
                    {p.value === 'urgent' && '🚨 '}
                    {p.value === 'important' && '⚠️ '}
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 申し送り内容 */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-muted mb-1.5">申し送り内容</label>
              <textarea value={content} onChange={(e) => setContent(e.target.value)}
                placeholder="状態変化、注意事項、引き継ぎ事項などを入力..."
                rows={4}
                className="w-full rounded-xl border border-border bg-surface px-4 py-3
                           text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20
                           transition-colors resize-none leading-relaxed" />
            </div>

            {/* 担当者名 */}
            <div className="mb-2">
              <label className="block text-sm font-medium text-muted mb-1.5">担当者名</label>
              <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)}
                placeholder="例: 田中"
                className="w-full rounded-xl border border-border bg-surface px-4 py-3
                           text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-colors" />
            </div>

            {error && <p className="text-sm text-red-500 mt-3" role="alert">{error}</p>}
          </div>

          <div className="flex gap-3 border-t border-border p-4 sm:p-5">
            <button type="button" onClick={onClose}
              className="flex-1 rounded-xl border border-border py-3 text-sm font-medium
                         text-muted hover:text-foreground hover:bg-surface-overlay transition-colors">
              キャンセル
            </button>
            <button type="submit"
              className="flex-1 rounded-xl bg-brand-500 py-3 text-sm font-semibold text-white
                         hover:bg-brand-600 transition-all shadow-sm shadow-brand-500/25">
              記録する
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
