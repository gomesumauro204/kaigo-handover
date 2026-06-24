export type Shift = 'morning' | 'afternoon' | 'night';
export type Priority = 'normal' | 'important' | 'urgent';
export type Status = 'unconfirmed' | 'confirmed' | 'in_progress' | 'completed';

export interface Confirmation {
  name: string;
  confirmedAt: string;
}

export interface HandoverNote {
  id: number;
  residentName: string;
  date: string; // YYYY-MM-DD
  shift: Shift;
  content: string;
  priority: Priority;
  status: Status;
  author: string;
  createdAt: string;
  updatedAt: string;
  confirmations: Confirmation[];
}

export const SHIFTS: { value: Shift; label: string }[] = [
  { value: 'morning', label: '早番' },
  { value: 'afternoon', label: '遅番' },
  { value: 'night', label: '夜勤' },
];

export const PRIORITIES: { value: Priority; label: string }[] = [
  { value: 'normal', label: '通常' },
  { value: 'important', label: '重要' },
  { value: 'urgent', label: '緊急' },
];

export const STATUSES: { value: Status; label: string }[] = [
  { value: 'unconfirmed', label: '未確認' },
  { value: 'confirmed', label: '確認済み' },
  { value: 'in_progress', label: '対応中' },
  { value: 'completed', label: '完了' },
];
