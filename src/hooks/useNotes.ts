import { useState } from 'react';
import { storage, type NoteInput } from '../lib/storage';
import type { Confirmation, HandoverNote, Status } from '../types';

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

  const updateStatus = (id: number, status: Status) => {
    const updated = storage.updateStatus(id, status);
    if (updated) setNotes((prev) => prev.map((n) => (n.id === id ? updated : n)));
  };

  const addConfirmation = (id: number, confirmation: Confirmation) => {
    const updated = storage.addConfirmation(id, confirmation);
    if (updated) setNotes((prev) => prev.map((n) => (n.id === id ? updated : n)));
  };

  return { notes, createNote, deleteNote, updateStatus, addConfirmation };
}
