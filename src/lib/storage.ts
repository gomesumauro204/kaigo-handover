import type { HandoverNote, Priority, Shift } from '../types';

const KEY = 'kaigo-notes';

function load(): HandoverNote[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]');
  } catch {
    return [];
  }
}

function save(notes: HandoverNote[]) {
  localStorage.setItem(KEY, JSON.stringify(notes));
}

function nextId(notes: HandoverNote[]): number {
  return notes.length === 0 ? 1 : Math.max(...notes.map((n) => n.id)) + 1;
}

export type NoteInput = {
  residentName: string;
  date: string;
  shift: Shift;
  content: string;
  priority: Priority;
  author: string;
};

export const storage = {
  getAll(): HandoverNote[] {
    return load().sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  create(input: NoteInput): HandoverNote {
    const notes = load();
    const note: HandoverNote = {
      id: nextId(notes),
      ...input,
      createdAt: new Date().toISOString(),
    };
    notes.push(note);
    save(notes);
    return note;
  },

  delete(id: number): void {
    save(load().filter((n) => n.id !== id));
  },
};
