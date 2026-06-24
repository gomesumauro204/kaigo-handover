import { useEffect, useRef, useState } from 'react';

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (name: string) => void;
}

export function ConfirmModal({ isOpen, onClose, onConfirm }: ConfirmModalProps) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setName(localStorage.getItem('kaigo-author') ?? '');
      setError('');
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
    if (!name.trim()) { setError('確認者名を入力してください'); return; }
    localStorage.setItem('kaigo-author', name.trim());
    onConfirm(name.trim());
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog" aria-modal="true" aria-labelledby="confirm-modal-title">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative w-full max-w-sm bg-surface-raised border border-border shadow-xl rounded">
        <form onSubmit={handleSubmit}>
          <div className="px-6 py-5" style={{ borderBottom: '1px solid var(--color-border)' }}>
            <h2 id="confirm-modal-title" className="text-base font-bold">確認者名を入力</h2>
            <p className="text-sm text-muted mt-1">この申し送りを確認した職員の名前を記録します。</p>
          </div>
          <div className="px-6 py-5">
            <label className="block text-sm font-medium mb-2">確認者名</label>
            <input
              ref={inputRef}
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="例: 鈴木"
              className="w-full border border-border bg-surface rounded px-3 py-2.5 text-sm
                         outline-none focus:ring-2 transition-colors"
              style={{ '--tw-ring-color': 'var(--color-primary-500)' } as React.CSSProperties}
            />
            {error && <p className="text-sm text-red-600 mt-2" role="alert">{error}</p>}
          </div>
          <div className="flex gap-3 px-6 py-4" style={{ borderTop: '1px solid var(--color-border)' }}>
            <button type="button" onClick={onClose}
              className="flex-1 py-2.5 text-sm font-medium border border-border rounded
                         text-muted hover:bg-surface-overlay transition-colors">
              キャンセル
            </button>
            <button type="submit"
              className="flex-1 py-2.5 text-sm font-semibold rounded text-white transition-colors"
              style={{ backgroundColor: 'var(--color-primary-600)' }}>
              確認済みにする
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
