import type { Status } from '../types';

export type SidebarView = 'all' | Status;

interface SidebarProps {
  view: SidebarView;
  onViewChange: (v: SidebarView) => void;
  onAddClick: () => void;
  counts: Record<Status, number>;
  isOpen: boolean;
  onClose: () => void;
}

const NAV_ITEMS: { view: SidebarView; label: string }[] = [
  { view: 'all', label: 'すべての申し送り' },
  { view: 'unconfirmed', label: '未確認' },
  { view: 'confirmed', label: '確認済み' },
  { view: 'in_progress', label: '対応中' },
  { view: 'completed', label: '完了' },
];

export function Sidebar({ view, onViewChange, onAddClick, counts, isOpen, onClose }: SidebarProps) {
  return (
    <aside
      className={`
        fixed inset-y-0 left-0 z-30 flex flex-col w-56 shrink-0
        lg:static lg:translate-x-0 transition-transform duration-200
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        no-print
      `}
      style={{ backgroundColor: 'var(--color-sidebar-bg)', borderRight: '1px solid var(--color-sidebar-border)' }}
    >
      {/* ロゴ・タイトル */}
      <div className="flex items-center gap-3 px-5 py-5"
        style={{ borderBottom: '1px solid var(--color-sidebar-border)' }}>
        <div className="flex flex-col">
          <span className="text-base font-bold leading-tight"
            style={{ color: 'var(--color-sidebar-text-active)' }}>
            申し送りノート
          </span>
          <span className="text-xs mt-0.5" style={{ color: 'var(--color-sidebar-text)' }}>
            介護記録管理システム
          </span>
        </div>
        {/* モバイル閉じるボタン */}
        <button onClick={onClose} className="ml-auto lg:hidden p-1 rounded"
          style={{ color: 'var(--color-sidebar-text)' }}>
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* 新規記録ボタン */}
      <div className="px-4 py-4" style={{ borderBottom: '1px solid var(--color-sidebar-border)' }}>
        <button
          onClick={onAddClick}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4
                     text-sm font-semibold rounded transition-colors"
          style={{ backgroundColor: 'var(--color-primary-600)', color: '#fff' }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--color-primary-700)')}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'var(--color-primary-600)')}
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          新規申し送り記録
        </button>
      </div>

      {/* ナビゲーション */}
      <nav className="flex-1 overflow-y-auto py-3 scrollbar-thin">
        <p className="px-5 py-2 text-xs font-semibold tracking-wider uppercase"
          style={{ color: 'var(--color-sidebar-text)', opacity: 0.6 }}>
          絞り込み
        </p>
        {NAV_ITEMS.map((item) => {
          const isActive = view === item.view;
          const count = item.view !== 'all' ? counts[item.view as Status] : null;
          return (
            <button
              key={item.view}
              onClick={() => onViewChange(item.view)}
              className="w-full flex items-center justify-between px-5 py-2.5 text-sm transition-colors"
              style={{
                backgroundColor: isActive ? 'var(--color-sidebar-active)' : 'transparent',
                color: isActive ? 'var(--color-sidebar-text-active)' : 'var(--color-sidebar-text)',
                fontWeight: isActive ? 600 : 400,
                borderLeft: isActive ? '3px solid var(--color-primary-400)' : '3px solid transparent',
              }}
              onMouseEnter={e => {
                if (!isActive) e.currentTarget.style.backgroundColor = 'var(--color-sidebar-hover)';
              }}
              onMouseLeave={e => {
                if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <span>{item.label}</span>
              {count !== null && count > 0 && (
                <span className="text-xs font-bold px-1.5 py-0.5 rounded"
                  style={{
                    backgroundColor: item.view === 'unconfirmed' ? '#b91c1c' : 'var(--color-sidebar-active)',
                    color: item.view === 'unconfirmed' ? '#fff' : 'var(--color-sidebar-text-active)',
                  }}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* フッター */}
      <div className="px-5 py-4 text-xs" style={{ color: 'var(--color-sidebar-text)', opacity: 0.5, borderTop: '1px solid var(--color-sidebar-border)' }}>
        データはブラウザに保存されます
      </div>
    </aside>
  );
}
