"use client";

import { format } from "date-fns";
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import { MonthTheme } from "@/types/calendar";
import { getMonthMeta } from "@/data/monthImages";
import Image from "next/image";

interface HeroPanelProps {
  currentMonth: Date;
  theme: MonthTheme;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
}

export default function HeroPanel({
  currentMonth,
  theme,
  onPrev,
  onNext,
  onToday,
}: HeroPanelProps) {
  const monthIndex = currentMonth.getMonth();
  const meta = getMonthMeta(monthIndex);

  return (
    <div className="flex flex-col h-full">
      {/* Hero image */}
      <div className="relative w-full aspect-[4/3] sm:aspect-auto sm:flex-1 rounded-2xl overflow-hidden">
        <Image
          src={meta.imageUrl}
          alt={meta.label}
          fill
          className="object-cover transition-all duration-700"
          sizes="(max-width: 768px) 100vw, 40vw"
          priority
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

        {/* Month name on image */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <p className="text-white/70 text-sm font-medium tracking-widest uppercase mb-1">
            {meta.label}
          </p>
          <h2 className="text-white text-4xl font-bold leading-none">
            {format(currentMonth, "MMMM")}
          </h2>
          <p className="text-white/80 text-lg font-light">
            {format(currentMonth, "yyyy")}
          </p>
        </div>
      </div>

      {/* Navigation controls */}
      <div className="flex items-center justify-between mt-4 px-1">
        <button
          onClick={onPrev}
          className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label="Previous month"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          onClick={onToday}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-colors hover:opacity-90"
          style={{ backgroundColor: theme.accent, color: theme.textOnAccent }}
        >
          <CalendarDays size={14} />
          Today
        </button>

        <button
          onClick={onNext}
          className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label="Next month"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}