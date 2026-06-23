import { useState } from 'react';
import { storage, type NoteInput } from '../lib/storage';
import type { HandoverNote } from '../types';

export function useNotes() {
  const [notes, setNotes] = useState<HandoverNote[]>(() => storage.getAll());

  const createNote = (input: NoteInput) => {
    const note = storage.create(input);
    setNotes((prev) => [note, ...prev]);
  };

  const deleteNote = (id: number) => {
    storage.delete(id);
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  return { notes, createNote, deleteNote };
}
