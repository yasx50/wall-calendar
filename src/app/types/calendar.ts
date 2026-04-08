export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface Note {
  id: string;
  dateKey: string; // "2025-04-01_2025-04-07"
  content: string;
  createdAt: string;
}

export type DayCellStatus =
  | "default"
  | "today"
  | "start"
  | "end"
  | "in-range"
  | "start-end"; // same day selected twice

export interface Holiday {
  date: string; // "YYYY-MM-DD"
  label: string;
  emoji?: string;
}

export interface MonthTheme {
  accent: string;       // hex color
  rangeColor: string;   // lighter shade for in-range days
  textOnAccent: string; // white or dark
}

export interface CalendarState {
  currentMonth: Date;
  range: DateRange;
  hoverDate: Date | null;
  notes: Record<string, string>; // dateKey → content
  isSelecting: boolean;
}