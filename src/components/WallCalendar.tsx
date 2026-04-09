"use client";

import { useCalendar } from "@/hooks/useCalendar";
import { MONTH_THEMES } from "@/lib/monthData";
import { CalendarHero } from "@/components/CalendarHero";
import { CalendarGrid } from "@/components/CalendarGrid";
import { NotesSidebar } from "@/components/NotesSidebar";

export default function WallCalendar() {
  const {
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
  } = useCalendar();

  const monthIndex = currentMonth.getMonth();
  const themeData = MONTH_THEMES[monthIndex];

  return (
    <div className="w-full max-w-6xl flex flex-col md:flex-row bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden min-h-[700px]">
      
      {/* Left Axis: Hero Image (Dynamic based on Month) */}
      <div className="md:w-5/12 lg:w-1/2 relative h-64 md:h-auto overflow-hidden">
        <CalendarHero themeData={themeData} currentMonth={currentMonth} />
      </div>

      {/* Right Axis: Calendar and Notes */}
      <div className="flex-1 flex flex-col p-6 sm:p-8 lg:p-10 relative">
        <div className="flex-1 flex flex-col">
          <CalendarGrid 
            currentMonth={currentMonth}
            range={range}
            hoveredDate={hoveredDate}
            onDayClick={handleDayClick}
            onDayHover={handleDayHover}
            onNextMonth={goToNextMonth}
            onPrevMonth={goToPrevMonth}
            onToday={goToToday}
            themeData={themeData}
          />
        </div>

        {/* Separator */}
        <div className="h-px w-full bg-white/10 my-6 sm:my-8" />

        {/* Bottom Section: Notes & Selection Info */}
        <div className="h-48 shrink-0">
          <NotesSidebar 
            notes={notes} 
            saveNote={saveNote}
            range={range}
            currentMonth={currentMonth}
            themeData={themeData}
            clearRange={clearRange}
          />
        </div>
      </div>
    </div>
  );
}
