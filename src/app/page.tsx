"use client";

import { useState, useCallback } from "react";
import { useCalendar } from "@/hooks/useCalendar";
import { getMonthMeta } from "@/data/monthImages";
import CalendarLayout from "@/components/CalendarLayout";

export default function Home() {
  const [direction, setDirection] = useState(1);

  const {
    currentMonth,
    range,
    activeNote,
    isInRange,
    isRangeStart,
    isRangeEnd,
    goToPrevMonth,
    goToNextMonth,
    goToToday,
    handleDayClick,
    handleDayHover,
    clearRange,
    setNote,
  } = useCalendar();

  const monthMeta = getMonthMeta(currentMonth.getMonth());

  const handlePrev = useCallback(() => {
    setDirection(-1);
    goToPrevMonth();
  }, [goToPrevMonth]);

  const handleNext = useCallback(() => {
    setDirection(1);
    goToNextMonth();
  }, [goToNextMonth]);

  return (
    <CalendarLayout
      currentMonth={currentMonth}
      theme={monthMeta.theme}
      rangeStart={range.start}
      rangeEnd={range.end}
      activeNote={activeNote}
      isInRange={isInRange}
      isRangeStart={isRangeStart}
      isRangeEnd={isRangeEnd}
      onDayClick={handleDayClick}
      onDayHover={handleDayHover}
      onPrevMonth={handlePrev}
      onNextMonth={handleNext}
      onToday={goToToday}
      onSaveNote={setNote}
      onClearRange={clearRange}
      direction={direction}
    />
  );
}