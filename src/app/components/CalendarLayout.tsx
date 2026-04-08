"use client";

import { AnimatePresence, motion } from "framer-motion";
import { format } from "date-fns";
import { MonthTheme } from "@/types/calendar";
import HeroPanel from "./HeroPanel";
import CalendarGrid from "./CalendarGrid";
import NotesPanel from "./NotesPanel";

interface CalendarLayoutProps {
  currentMonth: Date;
  theme: MonthTheme;
  rangeStart: Date | null;
  rangeEnd: Date | null;
  activeNote: string;
  isInRange: (date: Date) => boolean;
  isRangeStart: (date: Date) => boolean;
  isRangeEnd: (date: Date) => boolean;
  onDayClick: (date: Date) => void;
  onDayHover: (date: Date) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onToday: () => void;
  onSaveNote: (content: string) => void;
  onClearRange: () => void;
  direction: number; // +1 = forward, -1 = backward
}

const variants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 60 : -60,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({
    x: dir > 0 ? -60 : 60,
    opacity: 0,
  }),
};

export default function CalendarLayout({
  currentMonth,
  theme,
  rangeStart,
  rangeEnd,
  activeNote,
  isInRange,
  isRangeStart,
  isRangeEnd,
  onDayClick,
  onDayHover,
  onPrevMonth,
  onNextMonth,
  onToday,
  onSaveNote,
  onClearRange,
  direction,
}: CalendarLayoutProps) {
  return (
    <div
      className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center p-4 sm:p-6 lg:p-10"
    >
      {/* Wall calendar card */}
      <div
        className="w-full max-w-5xl bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden
          grid grid-cols-1 md:grid-cols-[2fr_3fr] lg:grid-cols-[5fr_7fr]"
        style={{ minHeight: "min(700px, 90vh)" }}
      >
        {/* LEFT — Hero panel */}
        <div className="p-5 sm:p-6 border-b md:border-b-0 md:border-r border-gray-100 dark:border-gray-800 flex flex-col">
          <HeroPanel
            currentMonth={currentMonth}
            theme={theme}
            onPrev={onPrevMonth}
            onNext={onNextMonth}
            onToday={onToday}
          />
        </div>

        {/* RIGHT — Grid + Notes */}
        <div className="p-5 sm:p-6 flex flex-col gap-5">
          {/* Animated calendar grid */}
          <div className="flex-1 overflow-hidden">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={format(currentMonth, "yyyy-MM")}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.25, ease: "easeInOut" }}
              >
                <CalendarGrid
                  currentMonth={currentMonth}
                  theme={theme}
                  isInRange={isInRange}
                  isRangeStart={isRangeStart}
                  isRangeEnd={isRangeEnd}
                  rangeStart={rangeStart}
                  rangeEnd={rangeEnd}
                  onDayClick={onDayClick}
                  onDayHover={onDayHover}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Notes panel */}
          <NotesPanel
            rangeStart={rangeStart}
            rangeEnd={rangeEnd}
            activeNote={activeNote}
            theme={theme}
            onSave={onSaveNote}
            onClearRange={onClearRange}
          />
        </div>
      </div>
    </div>
  );
}