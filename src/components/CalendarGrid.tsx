import { useMemo } from "react";
import { format, startOfMonth, startOfWeek, endOfMonth, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, isWithinInterval, isBefore, isAfter, isToday } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
import type { DateRange } from "@/hooks/useCalendar";

type CalendarGridProps = {
  currentMonth: Date;
  range: DateRange;
  hoveredDate: Date | null;
  onDayClick: (day: Date) => void;
  onDayHover: (day: Date) => void;
  onNextMonth: () => void;
  onPrevMonth: () => void;
  onToday: () => void;
  themeData: { accent: string };
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function CalendarGrid({
  currentMonth,
  range,
  hoveredDate,
  onDayClick,
  onDayHover,
  onNextMonth,
  onPrevMonth,
  onToday,
  themeData,
}: CalendarGridProps) {
  
  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(currentMonth));
    const end = endOfWeek(endOfMonth(currentMonth));
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  const isDayInRange = (day: Date) => {
    if (range.start && range.end) {
      if (isBefore(range.end, range.start)) {
        return isWithinInterval(day, { start: range.end, end: range.start });
      }
      return isWithinInterval(day, { start: range.start, end: range.end });
    }
    
    if (range.start && hoveredDate) {
      if (isBefore(hoveredDate, range.start)) {
        return isWithinInterval(day, { start: hoveredDate, end: range.start });
      } else {
        return isWithinInterval(day, { start: range.start, end: hoveredDate });
      }
    }
    return false;
  };

  return (
    <div className="flex flex-col h-full w-full select-none">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-medium tracking-wide">
          {format(currentMonth, "MMMM yyyy")}
        </h2>
        <div className="flex gap-2">
          <button 
            onClick={onToday}
            className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors flex items-center justify-center text-sm font-medium mr-2"
          >
            <CalendarIcon className="w-4 h-4 mr-2" />
            Today
          </button>
          <button 
            onClick={onPrevMonth}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <button 
            onClick={onNextMonth}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-y-4 gap-x-1 sm:gap-x-2 w-full text-center mb-4">
        {WEEKDAYS.map((day) => (
          <div key={day} className="text-xs uppercase tracking-widest text-white/40 font-semibold pb-2 border-b border-white/10">
            {day}
          </div>
        ))}
      </div>

      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={currentMonth.toISOString()}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-7 gap-y-1 sm:gap-y-2 gap-x-1 sm:gap-x-2 w-full flex-1"
        >
          {days.map((day) => {
            const isCurrentMonth = isSameMonth(day, currentMonth);
            const isStart = range.start && isSameDay(day, range.start);
            const isEnd = range.end && isSameDay(day, range.end);
            const isInRange = isDayInRange(day);
            const today = isToday(day);

            let bgClass = "transparent";
            let textClass = isCurrentMonth ? "text-white" : "text-white/20";
            let containerClass = "relative";

            if (isStart || isEnd) {
              bgClass = `${themeData.accent.replace('text-', 'bg-')}`;
              textClass = "text-white font-bold";
            } else if (isInRange) {
              bgClass = "bg-white/10";
              textClass = isCurrentMonth ? "text-white" : "text-white/40";
            }

            if (isInRange && !isStart && !isEnd) {
              containerClass += " before:absolute before:inset-0 before:-z-10 before:w-[calc(100%+8px)] before:-translate-x-[4px] before:bg-white/10";
            }
            if (isStart && range.start && range.end) {
              const goesRight = isBefore(range.start, range.end);
              if(goesRight) {
                 containerClass += " before:absolute before:inset-y-0 before:right-0 before:-z-10 before:w-1/2 before:bg-white/10";
              } else {
                 containerClass += " before:absolute before:inset-y-0 before:left-0 before:-z-10 before:w-1/2 before:bg-white/10";
              }
            }
            if (isEnd && range.start && range.end) {
              const goesRight = isBefore(range.start, range.end);
              if(goesRight) {
                 containerClass += " before:absolute before:inset-y-0 before:left-0 before:-z-10 before:w-1/2 before:bg-white/10";
              } else {
                 containerClass += " before:absolute before:inset-y-0 before:right-0 before:-z-10 before:w-1/2 before:bg-white/10";
              }
            }


            return (
              <div 
                key={day.toISOString()} 
                className={`py-1 flex justify-center items-center ${containerClass}`}
                onMouseEnter={() => onDayHover(day)}
                onMouseLeave={() => onDayHover(day)} // Or clear hover on mouse leave for entire grid
              >
                <button
                  onClick={() => onDayClick(day)}
                  className={`
                    w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-200
                    ${bgClass} ${textClass}
                    ${!isInRange && !isStart && !isEnd ? "hover:bg-white/10" : ""}
                    ${isStart || isEnd ? "shadow-lg scale-110" : ""}
                     relative z-10
                  `}
                >
                  {format(day, "d")}
                  
                  {today && !isStart && !isEnd && (
                    <div className={`absolute bottom-1 w-1 h-1 rounded-full ${themeData.accent.replace('text-', 'bg-')}`} />
                  )}
                </button>
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
