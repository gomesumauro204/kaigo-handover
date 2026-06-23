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
    <div className="mb-6 space-y-3 print:hidden">
      {/* 検索 & 日付 */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted pointer-events-none"
            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="利用者名で検索..."
            value={filters.search}
            onChange={(e) => set({ search: e.target.value })}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-surface-raised
                       text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20
                       transition-colors"
          />
        </div>
        <input
          type="date"
          value={filters.date}
          onChange={(e) => set({ date: e.target.value })}
          className="px-3 py-2.5 rounded-xl border border-border bg-surface-raised
                     text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20
                     transition-colors text-foreground"
        />
      </div>

      {/* シフト & 優先度フィルター */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => set({ shift: 'all' })}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors
            ${filters.shift === 'all'
              ? 'bg-brand-500 text-white'
              : 'bg-surface-overlay text-muted hover:text-foreground'}`}
        >
          すべて
        </button>
        {SHIFTS.map((s) => (
          <button
            key={s.value}
            onClick={() => set({ shift: s.value })}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors
              ${filters.shift === s.value
                ? 'bg-brand-500 text-white'
                : 'bg-surface-overlay text-muted hover:text-foreground'}`}
          >
            {s.emoji} {s.label}
          </button>
        ))}

        <div className="w-px bg-border mx-1" />

        {PRIORITIES.map((p) => (
          <button
            key={p.value}
            onClick={() => set({ priority: filters.priority === p.value ? 'all' : p.value })}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors
              ${filters.priority === p.value
                ? priorityActiveClass(p.value)
                : 'bg-surface-overlay text-muted hover:text-foreground'}`}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function priorityActiveClass(priority: Priority): string {
  switch (priority) {
    case 'urgent': return 'bg-red-500 text-white';
    case 'important': return 'bg-amber-500 text-white';
    case 'normal': return 'bg-emerald-500 text-white';
  }
}
