interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onAddClick: () => void;
  onPrint: () => void;
  noteCount: number;
}

export function Header({ isDark, onToggleTheme, onAddClick, onPrint, noteCount }: HeaderProps) {
  const today = new Date().toLocaleDateString('ja-JP', {
    year: 'numeric', month: 'long', day: 'numeric', weekday: 'long',
  });

  return (
    <header className="mb-8 print:mb-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">📋</span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">申し送りノート</h1>
          </div>
          <p className="text-sm text-muted">{today}</p>
          {noteCount > 0 && (
            <p className="text-xs text-muted mt-1">{noteCount}件の申し送り</p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0 print:hidden">
          {/* 印刷 */}
          <button
            onClick={onPrint}
            aria-label="印刷"
            className="flex h-9 w-9 items-center justify-center rounded-xl
                       bg-surface-overlay text-muted hover:text-foreground
                       transition-colors"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
          </button>

          {/* テーマ切り替え */}
          <button
            onClick={onToggleTheme}
            aria-label={isDark ? 'ライトモード' : 'ダークモード'}
            className="flex h-9 w-9 items-center justify-center rounded-xl
                       bg-surface-overlay text-muted hover:text-foreground
                       transition-colors"
          >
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

          {/* 追加ボタン */}
          <button
            onClick={onAddClick}
            className="flex h-9 items-center gap-1.5 rounded-xl bg-brand-500 px-4
                       text-sm font-semibold text-white transition-all duration-200
                       hover:bg-brand-600 hover:scale-105 active:scale-95
                       shadow-sm shadow-brand-500/25"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            <span className="hidden sm:inline">申し送りを追加</span>
          </button>
        </div>
      </div>
    </header>
  );
}
