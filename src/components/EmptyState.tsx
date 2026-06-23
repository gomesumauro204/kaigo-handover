interface EmptyStateProps {
  isFiltered: boolean;
  onAddClick: () => void;
}

export function EmptyState({ isFiltered, onAddClick }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-500/10 text-4xl">
        {isFiltered ? '🔍' : '📋'}
      </div>
      <h2 className="text-xl font-bold mb-2">
        {isFiltered ? '該当する申し送りがありません' : '申し送りを始めましょう'}
      </h2>
      <p className="text-muted text-sm max-w-sm mb-8 leading-relaxed">
        {isFiltered
          ? '検索条件を変えてみてください。'
          : '「申し送りを追加」ボタンから、利用者の状態変化や注意事項を記録できます。'}
      </p>
      {!isFiltered && (
        <button onClick={onAddClick}
          className="flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3
                     text-sm font-semibold text-white transition-all
                     hover:bg-brand-600 hover:scale-105 active:scale-95
                     shadow-sm shadow-brand-500/25">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          最初の申し送りを記録する
        </button>
      )}
    </div>
  );
}
