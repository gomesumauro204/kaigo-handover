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
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) document.addEventListener('keydown', h);
    return () => document.removeEventListener('keydown', h);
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

  const priorityBorder: Record<Priority, string> = {
    normal: 'var(--color-border)',
    important: '#b45309',
    urgent: '#dc2626',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      <div className="relative w-full max-w-lg bg-surface-raised border border-border shadow-xl rounded
                      max-h-[92dvh] overflow-y-auto scrollbar-thin">
        {/* ヘッダー */}
        <div className="flex items-center justify-between px-6 py-4"
          style={{ borderBottom: '1px solid var(--color-border)' }}>
          <h2 id="modal-title" className="text-base font-bold">新規申し送り記録</h2>
          <button onClick={onClose} className="text-muted hover:text-foreground transition-colors">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="px-6 py-5 space-y-4">
            {/* 利用者名 */}
            <div>
              <label className="block text-sm font-semibold mb-1.5">
                利用者名 <span className="text-red-600">*</span>
              </label>
              <input ref={inputRef} type="text" value={residentName}
                onChange={(e) => setResidentName(e.target.value)}
                placeholder="例: 山田 花子"
                className="w-full border border-border bg-surface rounded px-3 py-2.5
                           text-sm outline-none focus:ring-2 transition-colors" />
            </div>

            {/* 日付 & シフト */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-semibold mb-1.5">日付</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
                  className="w-full border border-border bg-surface rounded px-3 py-2.5
                             text-sm outline-none focus:ring-2 transition-colors text-foreground" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5">シフト</label>
                <div className="flex gap-1">
                  {SHIFTS.map((s) => (
                    <button key={s.value} type="button" onClick={() => setShift(s.value)}
                      className="flex-1 py-2.5 text-sm font-medium rounded border-2 transition-colors"
                      style={{
                        borderColor: shift === s.value ? 'var(--color-primary-600)' : 'var(--color-border)',
                        backgroundColor: shift === s.value ? 'var(--color-primary-50)' : 'var(--color-surface)',
                        color: shift === s.value ? 'var(--color-primary-700)' : 'var(--color-muted)',
                      }}>
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 優先度 */}
            <div>
              <label className="block text-sm font-semibold mb-1.5">優先度</label>
              <div className="flex gap-2">
                {PRIORITIES.map((p) => (
                  <button key={p.value} type="button" onClick={() => setPriority(p.value)}
                    className="flex-1 py-2.5 text-sm font-semibold rounded border-2 transition-all"
                    style={{
                      borderColor: priority === p.value ? priorityBorder[p.value] : 'var(--color-border)',
                      backgroundColor: priority === p.value
                        ? p.value === 'urgent' ? '#fef2f2' : p.value === 'important' ? '#fffbeb' : 'var(--color-surface-overlay)'
                        : 'var(--color-surface)',
                      color: priority === p.value ? priorityBorder[p.value] : 'var(--color-muted)',
                    }}>
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 申し送り内容 */}
            <div>
              <label className="block text-sm font-semibold mb-1.5">
                申し送り内容 <span className="text-red-600">*</span>
              </label>
              <textarea value={content} onChange={(e) => setContent(e.target.value)}
                placeholder="状態変化、注意事項、引き継ぎ事項などを入力してください"
                rows={5}
                className="w-full border border-border bg-surface rounded px-3 py-2.5
                           text-sm outline-none focus:ring-2 transition-colors
                           resize-none leading-relaxed scrollbar-thin" />
            </div>

            {/* 担当者名 */}
            <div>
              <label className="block text-sm font-semibold mb-1.5">
                担当者名 <span className="text-red-600">*</span>
              </label>
              <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)}
                placeholder="例: 田中"
                className="w-full border border-border bg-surface rounded px-3 py-2.5
                           text-sm outline-none focus:ring-2 transition-colors" />
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded px-3 py-2" role="alert">
                {error}
              </p>
            )}
          </div>

          <div className="flex gap-3 px-6 py-4" style={{ borderTop: '1px solid var(--color-border)' }}>
            <button type="button" onClick={onClose}
              className="flex-1 py-3 text-sm font-medium border border-border rounded
                         text-muted hover:bg-surface-overlay transition-colors">
              キャンセル
            </button>
            <button type="submit"
              className="flex-1 py-3 text-sm font-semibold rounded text-white transition-colors"
              style={{ backgroundColor: 'var(--color-primary-600)' }}>
              記録する
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
