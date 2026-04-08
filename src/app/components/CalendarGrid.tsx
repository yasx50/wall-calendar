"use client";

import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  format,
  isEqual,
  startOfDay,
} from "date-fns";
import { MonthTheme, DayCellStatus } from "@/types/calendar";
import DayCell from "./DayCell";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

interface CalendarGridProps {
  currentMonth: Date;
  theme: MonthTheme;
  isInRange: (date: Date) => boolean;
  isRangeStart: (date: Date) => boolean;
  isRangeEnd: (date: Date) => boolean;
  rangeStart: Date | null;
  rangeEnd: Date | null;
  onDayClick: (date: Date) => void;
  onDayHover: (date: Date) => void;
}

export default function CalendarGrid({
  currentMonth,
  theme,
  isInRange,
  isRangeStart,
  isRangeEnd,
  rangeStart,
  rangeEnd,
  onDayClick,
  onDayHover,
}: CalendarGridProps) {
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const startPadding = getDay(monthStart); // 0=Sun

  const getStatus = (date: Date): DayCellStatus => {
    const isStart = isRangeStart(date);
    const isEnd = isRangeEnd(date);
    if (isStart && isEnd) return "start-end";
    if (isStart) return "start";
    if (isEnd) return "end";
    if (isInRange(date)) return "in-range";
    return "default";
  };

  return (
    <div className="w-full">
      {/* Weekday headers */}
      <div className="grid grid-cols-7 mb-2">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="text-center text-xs font-semibold uppercase tracking-wider py-2"
            style={{ color: theme.accent }}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7">
        {/* Leading empty cells */}
        {Array.from({ length: startPadding }).map((_, i) => (
          <div key={`pad-${i}`} className="h-14 sm:h-16" />
        ))}

        {/* Actual days */}
        {days.map((date) => (
          <DayCell
            key={format(date, "yyyy-MM-dd")}
            date={date}
            currentMonth={currentMonth}
            status={getStatus(date)}
            theme={theme}
            onClick={onDayClick}
            onMouseEnter={onDayHover}
          />
        ))}
      </div>
    </div>
  );
}