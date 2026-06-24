import type { Confirmation, HandoverNote, Priority, Shift, Status } from '../types';

const KEY = 'kaigo-notes-v2';

function load(): HandoverNote[] {
  try {
    // v1からのマイグレーション対応
    const raw = localStorage.getItem(KEY) ?? localStorage.getItem('kaigo-notes') ?? '[]';
    const notes = JSON.parse(raw) as HandoverNote[];
    return notes.map((n) => ({
      ...n,
      status: n.status ?? 'unconfirmed',
      confirmations: n.confirmations ?? [],
      updatedAt: n.updatedAt ?? n.createdAt,
    }));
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

const SHIFT_LABEL: Record<string, string> = { morning: '早番', afternoon: '遅番', night: '夜勤' };
const PRIORITY_LABEL: Record<string, string> = { normal: '通常', important: '重要', urgent: '緊急' };
const STATUS_LABEL: Record<string, string> = {
  unconfirmed: '未確認', confirmed: '確認済み', in_progress: '対応中', completed: '完了',
};

export const storage = {
  getAll(): HandoverNote[] {
    return load().sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  create(input: NoteInput): HandoverNote {
    const notes = load();
    const now = new Date().toISOString();
    const note: HandoverNote = {
      id: nextId(notes),
      ...input,
      status: 'unconfirmed',
      confirmations: [],
      createdAt: now,
      updatedAt: now,
    };
    notes.push(note);
    save(notes);
    return note;
  },

  updateStatus(id: number, status: Status): HandoverNote | null {
    const notes = load();
    const idx = notes.findIndex((n) => n.id === id);
    if (idx === -1) return null;
    notes[idx] = { ...notes[idx], status, updatedAt: new Date().toISOString() };
    save(notes);
    return notes[idx];
  },

  addConfirmation(id: number, confirmation: Confirmation): HandoverNote | null {
    const notes = load();
    const idx = notes.findIndex((n) => n.id === id);
    if (idx === -1) return null;
    const updated: HandoverNote = {
      ...notes[idx],
      confirmations: [...notes[idx].confirmations, confirmation],
      // 未確認 → 確認済み に自動遷移
      status: notes[idx].status === 'unconfirmed' ? 'confirmed' : notes[idx].status,
      updatedAt: new Date().toISOString(),
    };
    notes[idx] = updated;
    save(notes);
    return updated;
  },

  delete(id: number): void {
    save(load().filter((n) => n.id !== id));
  },

  /** CSV文字列を生成（将来のバックエンド移行時はAPIから同等データを取得） */
  toCSV(notes: HandoverNote[]): string {
    const header = ['ID', '利用者名', '日付', 'シフト', '優先度', 'ステータス', '内容', '担当者', '確認者', '記録日時'];
    const rows = notes.map((n) => [
      n.id,
      n.residentName,
      n.date,
      SHIFT_LABEL[n.shift] ?? n.shift,
      PRIORITY_LABEL[n.priority] ?? n.priority,
      STATUS_LABEL[n.status] ?? n.status,
      `"${n.content.replace(/"/g, '""').replace(/\n/g, ' ')}"`,
      n.author,
      n.confirmations.map((c) => c.name).join('・'),
      new Date(n.createdAt).toLocaleString('ja-JP'),
    ]);
    return '﻿' + [header, ...rows].map((r) => r.join(',')).join('\r\n');
  },

  /** テキスト形式でクリップボード用文字列を生成 */
  toText(notes: HandoverNote[]): string {
    return notes
      .map((n) => {
        const lines = [
          `【${PRIORITY_LABEL[n.priority]}】${n.residentName} 様`,
          `日付: ${n.date}  シフト: ${SHIFT_LABEL[n.shift]}  状態: ${STATUS_LABEL[n.status]}`,
          `担当: ${n.author}`,
          `内容: ${n.content}`,
        ];
        if (n.confirmations.length > 0) {
          lines.push(`確認者: ${n.confirmations.map((c) => c.name).join('・')}`);
        }
        return lines.join('\n');
      })
      .join('\n' + '─'.repeat(40) + '\n');
  },
};
