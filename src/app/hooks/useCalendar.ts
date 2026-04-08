"use client";

import { useState, useCallback, useEffect } from "react";
import {
  startOfMonth,
  endOfMonth,
  addMonths,
  subMonths,
  format,
  isAfter,
  isBefore,
  isEqual,
  parseISO,
} from "date-fns";
import { DateRange, CalendarState } from "@/types/calendar";

const NOTES_STORAGE_KEY = "wall-calendar-notes";

function makeDateKey(start: Date, end: Date): string {
  const s = isAfter(start, end) ? end : start;
  const e = isAfter(start, end) ? start : end;
  return `${format(s, "yyyy-MM-dd")}_${format(e, "yyyy-MM-dd")}`;
}

function loadNotes(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(NOTES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveNotes(notes: Record<string, string>) {
  if (typeof window === "undefined") return;
  localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
}

export function useCalendar() {
  const [currentMonth, setCurrentMonth] = useState<Date>(startOfMonth(new Date()));
  const [range, setRange] = useState<DateRange>({ start: null, end: null });
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const [isSelecting, setIsSelecting] = useState(false);
  const [notes, setNotes] = useState<Record<string, string>>({});

  // Load notes from localStorage on mount
  useEffect(() => {
    setNotes(loadNotes());
  }, []);

  const goToPrevMonth = useCallback(() => {
    setCurrentMonth((m) => startOfMonth(subMonths(m, 1)));
  }, []);

  const goToNextMonth = useCallback(() => {
    setCurrentMonth((m) => startOfMonth(addMonths(m, 1)));
  }, []);

  const goToToday = useCallback(() => {
    setCurrentMonth(startOfMonth(new Date()));
  }, []);

  const handleDayClick = useCallback(
    (date: Date) => {
      if (!isSelecting || !range.start) {
        // Start a new selection
        setRange({ start: date, end: null });
        setIsSelecting(true);
      } else {
        // Complete the range
        const start = isAfter(date, range.start) ? range.start : date;
        const end = isAfter(date, range.start) ? date : range.start;
        setRange({ start, end });
        setIsSelecting(false);
        setHoverDate(null);
      }
    },
    [isSelecting, range.start]
  );

  const handleDayHover = useCallback(
    (date: Date) => {
      if (isSelecting) {
        setHoverDate(date);
      }
    },
    [isSelecting]
  );

  const clearRange = useCallback(() => {
    setRange({ start: null, end: null });
    setIsSelecting(false);
    setHoverDate(null);
  }, []);

  // Compute the active end for range preview while selecting
  const activeEnd = isSelecting ? hoverDate : range.end;

  const isInRange = useCallback(
    (date: Date): boolean => {
      const start = range.start;
      const end = activeEnd;
      if (!start || !end) return false;
      const lo = isAfter(start, end) ? end : start;
      const hi = isAfter(start, end) ? start : end;
      return isAfter(date, lo) && isBefore(date, hi);
    },
    [range.start, activeEnd]
  );

  const isRangeStart = useCallback(
    (date: Date): boolean => {
      if (!range.start) return false;
      const start = activeEnd && isAfter(range.start, activeEnd) ? activeEnd : range.start;
      return isEqual(date, start!);
    },
    [range.start, activeEnd]
  );

  const isRangeEnd = useCallback(
    (date: Date): boolean => {
      if (!range.start || !activeEnd) return false;
      const end = isAfter(range.start, activeEnd) ? range.start : activeEnd;
      return isEqual(date, end);
    },
    [range.start, activeEnd]
  );

  // Notes helpers
  const activeNoteKey =
    range.start && range.end ? makeDateKey(range.start, range.end) : null;

  const setNote = useCallback(
    (content: string) => {
      if (!activeNoteKey) return;
      const updated = { ...notes, [activeNoteKey]: content };
      setNotes(updated);
      saveNotes(updated);
    },
    [activeNoteKey, notes]
  );

  const activeNote = activeNoteKey ? notes[activeNoteKey] ?? "" : "";

  return {
    currentMonth,
    range,
    hoverDate,
    isSelecting,
    notes,
    activeNote,
    activeNoteKey,
    goToPrevMonth,
    goToNextMonth,
    goToToday,
    handleDayClick,
    handleDayHover,
    clearRange,
    isInRange,
    isRangeStart,
    isRangeEnd,
    setNote,
  };
}