export type Shift = 'morning' | 'afternoon' | 'night';
export type Priority = 'normal' | 'important' | 'urgent';

export interface HandoverNote {
  id: number;
  residentName: string;
  date: string; // YYYY-MM-DD
  shift: Shift;
  content: string;
  priority: Priority;
  author: string;
  createdAt: string;
}

export const SHIFTS: { value: Shift; label: string; emoji: string }[] = [
  { value: 'morning', label: '早番', emoji: '🌅' },
  { value: 'afternoon', label: '遅番', emoji: '☀️' },
  { value: 'night', label: '夜勤', emoji: '🌙' },
];

export const PRIORITIES: { value: Priority; label: string }[] = [
  { value: 'normal', label: '通常' },
  { value: 'important', label: '重要' },
  { value: 'urgent', label: '至急' },
];
