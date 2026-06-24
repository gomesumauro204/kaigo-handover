import type { SidebarView } from './Sidebar';

const VIEW_LABELS: Record<SidebarView, string> = {
  all: '申し送り一覧',
  unconfirmed: '未確認',
  confirmed: '確認済み',
  in_progress: '対応中',
  completed: '完了',
};

interface TopBarProps {
  view: SidebarView;
  noteCount: number;
  isDark: boolean;
  onToggleTheme: () => void;
  onMenuClick: () => void;
}

export function TopBar({ view, noteCount, isDark, onToggleTheme, onMenuClick }: TopBarProps) {
  const today = new Date().toLocaleDateString('ja-JP', {
    year: 'numeric', month: 'long', day: 'numeric', weekday: 'long',
  });

  return (
    <header className="flex items-center justify-between px-5 py-3 bg-surface-raised no-print"
      style={{ borderBottom: '1px solid var(--color-border)' }}>
      {/* 左：ハンバーガー + タイトル */}
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick}
          className="lg:hidden p-2 rounded text-muted hover:text-foreground hover:bg-surface-overlay transition-colors"
          aria-label="メニュー">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <div>
          <h1 className="text-base font-bold leading-tight">{VIEW_LABELS[view]}</h1>
          <p className="text-xs text-muted">{today}　{noteCount}件</p>
        </div>
      </div>

      {/* 右：印刷・テーマ切り替え */}
      <div className="flex items-center gap-2">
        <button onClick={() => window.print()}
          className="flex items-center gap-1.5 px-3 py-2 text-sm text-muted
                     hover:text-foreground hover:bg-surface-overlay rounded transition-colors"
          aria-label="印刷">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          <span className="hidden sm:inline">印刷</span>
        </button>

        <button onClick={onToggleTheme}
          className="p-2 text-muted hover:text-foreground hover:bg-surface-overlay rounded transition-colors"
          aria-label={isDark ? 'ライトモード' : 'ダークモード'}>
          {isDark ? (
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
