"use client";

import WallCalendar from "@/components/WallCalendar";

export default function Home() {
  return (
    <main className="min-h-[100dvh] bg-[#030712] text-neutral-100 flex items-center justify-center p-4 sm:p-8">
      <WallCalendar />
    </main>
  );
}