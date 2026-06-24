import { useMemo, useState } from 'react';
import { Sidebar, type SidebarView } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { FilterBar, type Filters } from './components/FilterBar';
import { NoteRow } from './components/NoteRow';
import { NoteModal } from './components/NoteModal';
import { ConfirmModal } from './components/ConfirmModal';
import { ExportBar } from './components/ExportBar';
import { EmptyState } from './components/EmptyState';
import { useNotes } from './hooks/useNotes';
import { useTheme } from './hooks/useTheme';
import type { Status } from './types';

function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export default function App() {
  const { notes, createNote, deleteNote, updateStatus, addConfirmation } = useNotes();
  const { isDark, toggle } = useTheme();
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmTarget, setConfirmTarget] = useState<number | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [view, setView] = useState<SidebarView>('all');
  const [filters, setFilters] = useState<Filters>({
    search: '',
    shift: 'all',
    priority: 'all',
    date: today(),
  });

  const filtered = useMemo(() => {
    return notes.filter((n) => {
      if (view !== 'all' && n.status !== view) return false;
      if (filters.search && !n.residentName.includes(filters.search)) return false;
      if (filters.shift !== 'all' && n.shift !== filters.shift) return false;
      if (filters.priority !== 'all' && n.priority !== filters.priority) return false;
      if (filters.date && n.date !== filters.date) return false;
      return true;
    });
  }, [notes, filters, view]);

  const counts = useMemo(() => ({
    unconfirmed: notes.filter((n) => n.status === 'unconfirmed').length,
    confirmed:   notes.filter((n) => n.status === 'confirmed').length,
    in_progress: notes.filter((n) => n.status === 'in_progress').length,
    completed:   notes.filter((n) => n.status === 'completed').length,
  }), [notes]);

  const isFiltered =
    !!filters.search || filters.shift !== 'all' || filters.priority !== 'all' || !!filters.date;

  return (
    <div className="flex h-dvh overflow-hidden bg-surface">
      {/* モバイル：サイドバーオーバーレイ */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)} />
      )}

      <Sidebar
        view={view}
        onViewChange={(v) => { setView(v); setSidebarOpen(false); }}
        onAddClick={() => { setModalOpen(true); setSidebarOpen(false); }}
        counts={counts}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* メインエリア */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar
          isDark={isDark}
          onToggleTheme={toggle}
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          view={view}
          noteCount={filtered.length}
        />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 scrollbar-thin">
          <ExportBar notes={filtered} />
          <FilterBar filters={filters} onChange={setFilters} />

          {filtered.length === 0 ? (
            <EmptyState
              isFiltered={isFiltered && notes.length > 0}
              onAddClick={() => setModalOpen(true)}
            />
          ) : (
            <div className="bg-surface-raised border border-border rounded overflow-hidden">
              <table className="w-full border-collapse text-sm">
                <thead style={{ backgroundColor: 'var(--color-surface-overlay)', borderBottom: '2px solid var(--color-border)' }}>
                  <tr>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-muted uppercase tracking-wide w-28">優先度</th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-muted uppercase tracking-wide">利用者名</th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-muted uppercase tracking-wide hidden sm:table-cell w-16">シフト</th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-muted uppercase tracking-wide hidden md:table-cell w-28">日付</th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-muted uppercase tracking-wide w-28">状態</th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-muted uppercase tracking-wide hidden lg:table-cell">担当者</th>
                    <th className="w-8"></th>
                  </tr>
                </thead>
                <tbody style={{ borderTop: 'none' }}>
                  {filtered.map((note, i) => (
                    <tr key={note.id} style={{ display: 'contents' }}>
                      <NoteRow
                        note={note}
                        onDelete={deleteNote}
                        onConfirm={(id) => setConfirmTarget(id)}
                        onStatusChange={(id, status: Status) => updateStatus(id, status)}
                      />
                      {i < filtered.length - 1 && (
                        <tr style={{ borderBottom: '1px solid var(--color-border)' }} />
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>

      <NoteModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={createNote}
      />

      <ConfirmModal
        isOpen={confirmTarget !== null}
        onClose={() => setConfirmTarget(null)}
        onConfirm={(name) => {
          if (confirmTarget !== null) {
            addConfirmation(confirmTarget, { name, confirmedAt: new Date().toISOString() });
            setConfirmTarget(null);
          }
        }}
      />
    </div>
  );
}
