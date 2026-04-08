"use client";

import { format, isToday, isSameMonth } from "date-fns";
import { DayCellStatus, MonthTheme } from "@/types/calendar";
import { getHolidayForDate } from "@/data/holidays";

interface DayCellProps {
  date: Date;
  currentMonth: Date;
  status: DayCellStatus;
  theme: MonthTheme;
  onClick: (date: Date) => void;
  onMouseEnter: (date: Date) => void;
}

export default function DayCell({
  date,
  currentMonth,
  status,
  theme,
  onClick,
  onMouseEnter,
}: DayCellProps) {
  const dateStr = format(date, "yyyy-MM-dd");
  const holiday = getHolidayForDate(dateStr);
  const isCurrentMonth = isSameMonth(date, currentMonth);
  const todayFlag = isToday(date);

  const isStart = status === "start" || status === "start-end";
  const isEnd = status === "end" || status === "start-end";
  const isRange = status === "in-range";
  const isSelected = isStart || isEnd;

  return (
    <div
      className={`
        relative flex flex-col items-center justify-start
        h-14 sm:h-16 cursor-pointer select-none
        transition-all duration-150
        ${isRange ? "rounded-none" : "rounded-xl"}
        ${isStart ? "rounded-l-xl rounded-r-none" : ""}
        ${isEnd ? "rounded-r-xl rounded-l-none" : ""}
        ${status === "start-end" ? "rounded-xl" : ""}
      `}
      style={{
        backgroundColor: isRange
          ? theme.rangeColor
          : isSelected
          ? theme.accent
          : "transparent",
      }}
      onClick={() => onClick(date)}
      onMouseEnter={() => onMouseEnter(date)}
    >
      {/* Day number */}
      <span
        className={`
          mt-1.5 w-8 h-8 flex items-center justify-center
          rounded-full text-sm font-medium transition-all
          ${!isCurrentMonth ? "opacity-30" : ""}
          ${isSelected ? "text-white font-bold" : ""}
          ${
            todayFlag && !isSelected
              ? "ring-2 font-bold"
              : ""
          }
          ${
            !isSelected && !isRange && isCurrentMonth
              ? "hover:bg-gray-100 dark:hover:bg-gray-700"
              : ""
          }
        `}
        style={{
          color: isSelected
            ? theme.textOnAccent
            : todayFlag
            ? theme.accent
            : undefined,
          ringColor: todayFlag && !isSelected ? theme.accent : undefined,
          ...(todayFlag && !isSelected
            ? { boxShadow: `0 0 0 2px ${theme.accent}` }
            : {}),
        }}
      >
        {format(date, "d")}
      </span>

      {/* Holiday dot */}
      {holiday && (
        <span
          className="absolute bottom-1 text-[10px] leading-none"
          title={holiday.label}
        >
          {holiday.emoji ?? "•"}
        </span>
      )}
    </div>
  );
}