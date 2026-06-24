import type { Priority, Shift } from '../types';
import { SHIFTS, PRIORITIES } from '../types';

export interface Filters {
  search: string;
  shift: Shift | 'all';
  priority: Priority | 'all';
  date: string;
}

interface FilterBarProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

export function FilterBar({ filters, onChange }: FilterBarProps) {
  const set = (patch: Partial<Filters>) => onChange({ ...filters, ...patch });

  return (
    <div className="mb-4 space-y-2 no-print">
      <div className="flex gap-2 flex-wrap">
        {/* 検索 */}
        <div className="relative flex-1 min-w-40">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted pointer-events-none"
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="利用者名で検索"
            value={filters.search}
            onChange={(e) => set({ search: e.target.value })}
            className="w-full pl-9 pr-3 py-2 border border-border bg-surface-raised rounded
                       text-sm outline-none focus:ring-2 transition-colors"
          />
        </div>

        {/* 日付 */}
        <input
          type="date"
          value={filters.date}
          onChange={(e) => set({ date: e.target.value })}
          className="px-3 py-2 border border-border bg-surface-raised rounded
                     text-sm outline-none focus:ring-2 transition-colors text-foreground"
        />

        {/* 日付クリア */}
        {filters.date && (
          <button onClick={() => set({ date: '' })}
            className="px-3 py-2 text-sm border border-border bg-surface-raised rounded
                       text-muted hover:text-foreground hover:bg-surface-overlay transition-colors">
            日付クリア
          </button>
        )}
      </div>

      {/* シフト・優先度フィルター */}
      <div className="flex flex-wrap gap-1.5">
        <span className="text-xs text-muted self-center mr-1">シフト:</span>
        {[{ value: 'all' as const, label: 'すべて' }, ...SHIFTS].map((s) => (
          <button key={s.value}
            onClick={() => set({ shift: s.value })}
            className={`px-2.5 py-1 text-xs rounded border transition-colors
              ${filters.shift === s.value
                ? 'font-semibold text-white border-transparent'
                : 'border-border text-muted hover:text-foreground bg-surface-raised'}`}
            style={filters.shift === s.value ? { backgroundColor: 'var(--color-primary-600)' } : {}}>
            {s.label}
          </button>
        ))}

        <span className="text-xs text-muted self-center ml-3 mr-1">優先度:</span>
        {PRIORITIES.map((p) => (
          <button key={p.value}
            onClick={() => set({ priority: filters.priority === p.value ? 'all' : p.value })}
            className={`px-2.5 py-1 text-xs rounded border transition-colors
              ${filters.priority === p.value
                ? 'font-semibold text-white border-transparent'
                : 'border-border text-muted hover:text-foreground bg-surface-raised'}`}
            style={filters.priority === p.value
              ? { backgroundColor: p.value === 'urgent' ? '#dc2626' : p.value === 'important' ? '#b45309' : '#374151' }
              : {}}>
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}
