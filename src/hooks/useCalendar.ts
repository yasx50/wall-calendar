import { useState, useEffect, useCallback } from "react";
import {
  addMonths,
  subMonths,
  isSameDay,
  isBefore,
  isAfter,
} from "date-fns";

export type DateRange = {
  start: Date | null;
  end: Date | null;
};

export function useCalendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [range, setRange] = useState<DateRange>({ start: null, end: null });
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});

  // Load notes from localStorage on mount
  useEffect(() => {
    try {
      const savedNotes = localStorage.getItem("calendar_notes");
      if (savedNotes) {
        setNotes(JSON.parse(savedNotes));
      }
    } catch (err) {
      console.error("Failed to load notes", err);
    }
  }, []);

  const saveNote = useCallback((key: string, content: string) => {
    setNotes((prev) => {
      const updated = { ...prev, [key]: content };
      localStorage.setItem("calendar_notes", JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clearRange = useCallback(() => {
    setRange({ start: null, end: null });
  }, []);

  const handleDayClick = useCallback(
    (day: Date) => {
      if (!range.start || (range.start && range.end)) {
        // Start a new range
        setRange({ start: day, end: null });
      } else if (range.start && !range.end) {
        // Finish range
        if (isBefore(day, range.start)) {
          // If clicked before start, make the new day the start
          setRange({ start: day, end: null });
        } else {
          setRange({ start: range.start, end: day });
        }
      }
    },
    [range]
  );

  const handleDayHover = useCallback(
    (day: Date) => {
      if (range.start && !range.end) {
        setHoveredDate(day);
      } else {
        setHoveredDate(null);
      }
    },
    [range]
  );

  const goToNextMonth = useCallback(() => {
    setCurrentMonth((prev) => addMonths(prev, 1));
  }, []);

  const goToPrevMonth = useCallback(() => {
    setCurrentMonth((prev) => subMonths(prev, 1));
  }, []);

  const goToToday = useCallback(() => {
    setCurrentMonth(new Date());
  }, []);

  return {
    currentMonth,
    range,
    hoveredDate,
    notes,
    saveNote,
    clearRange,
    handleDayClick,
    handleDayHover,
    goToNextMonth,
    goToPrevMonth,
    goToToday,
  };
}
