interface EmptyStateProps {
  isFiltered: boolean;
  onAddClick: () => void;
}

export function EmptyState({ isFiltered, onAddClick }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      <div className="mb-5 w-16 h-16 flex items-center justify-center rounded border-2 border-dashed border-border">
        <svg className="h-7 w-7 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          {isFiltered ? (
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          )}
        </svg>
      </div>
      <h2 className="text-base font-bold mb-2">
        {isFiltered ? '該当する申し送りがありません' : '申し送りがまだありません'}
      </h2>
      <p className="text-sm text-muted max-w-xs mb-6 leading-relaxed">
        {isFiltered
          ? '検索条件を変更するか、フィルターをクリアしてください。'
          : 'サイドバーの「新規申し送り記録」ボタン、または下のボタンから記録を開始できます。'}
      </p>
      {!isFiltered && (
        <button onClick={onAddClick}
          className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded transition-colors"
          style={{ backgroundColor: 'var(--color-primary-600)' }}>
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          新規申し送り記録
        </button>
      )}
    </div>
  );
}
