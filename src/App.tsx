import { useMemo, useState } from 'react';
import { Header } from './components/Header';
import { FilterBar, type Filters } from './components/FilterBar';
import { NoteCard } from './components/NoteCard';
import { NoteModal } from './components/NoteModal';
import { EmptyState } from './components/EmptyState';
import { useNotes } from './hooks/useNotes';
import { useTheme } from './hooks/useTheme';

function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export default function App() {
  const { notes, createNote, deleteNote } = useNotes();
  const { isDark, toggle } = useTheme();
  const [modalOpen, setModalOpen] = useState(false);
  const [filters, setFilters] = useState<Filters>({
    search: '',
    shift: 'all',
    priority: 'all',
    date: today(),
  });

  const filtered = useMemo(() => {
    return notes.filter((n) => {
      if (filters.search && !n.residentName.includes(filters.search)) return false;
      if (filters.shift !== 'all' && n.shift !== filters.shift) return false;
      if (filters.priority !== 'all' && n.priority !== filters.priority) return false;
      if (filters.date && n.date !== filters.date) return false;
      return true;
    });
  }, [notes, filters]);

  const isFiltered =
    !!filters.search || filters.shift !== 'all' || filters.priority !== 'all' || !!filters.date;

  return (
    <div className="min-h-screen">
      {/* 背景装飾 */}
      <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden>
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-brand-500/5 blur-3xl dark:bg-brand-500/10" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-brand-500/5 blur-3xl dark:bg-brand-500/10" />
      </div>

      <main className="mx-auto max-w-2xl px-4 sm:px-6 py-8 sm:py-12">
        <Header
          isDark={isDark}
          onToggleTheme={toggle}
          onAddClick={() => setModalOpen(true)}
          onPrint={() => window.print()}
          noteCount={filtered.length}
        />

        <FilterBar filters={filters} onChange={setFilters} />

        {filtered.length === 0 ? (
          <EmptyState isFiltered={isFiltered && notes.length > 0} onAddClick={() => setModalOpen(true)} />
        ) : (
          <div className="space-y-3">
            {filtered.map((note) => (
              <NoteCard key={note.id} note={note} onDelete={deleteNote} />
            ))}
          </div>
        )}
      </main>

      <NoteModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={createNote}
      />

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @media print {
          body { background: white !important; color: black !important; }
          .print\\:hidden { display: none !important; }
        }
      `}</style>
    </div>
  );
}
