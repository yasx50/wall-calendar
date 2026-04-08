import { Holiday } from "@/types/calendar";

export const HOLIDAYS: Holiday[] = [
  { date: "2025-01-01", label: "New Year's Day", emoji: "🎉" },
  { date: "2025-01-26", label: "Republic Day", emoji: "🇮🇳" },
  { date: "2025-03-14", label: "Holi", emoji: "🎨" },
  { date: "2025-04-14", label: "Dr. Ambedkar Jayanti", emoji: "📘" },
  { date: "2025-04-18", label: "Good Friday", emoji: "✝️" },
  { date: "2025-05-01", label: "Labour Day", emoji: "⚒️" },
  { date: "2025-06-15", label: "Father's Day", emoji: "👨" },
  { date: "2025-08-15", label: "Independence Day", emoji: "🇮🇳" },
  { date: "2025-09-02", label: "Ganesh Chaturthi", emoji: "🐘" },
  { date: "2025-10-02", label: "Gandhi Jayanti", emoji: "🕊️" },
  { date: "2025-10-20", label: "Dussehra", emoji: "🏹" },
  { date: "2025-10-31", label: "Halloween", emoji: "🎃" },
  { date: "2025-11-05", label: "Diwali", emoji: "🪔" },
  { date: "2025-12-25", label: "Christmas", emoji: "🎄" },
  { date: "2026-01-01", label: "New Year's Day", emoji: "🎉" },
  { date: "2026-01-26", label: "Republic Day", emoji: "🇮🇳" },
  { date: "2026-04-01", label: "April Fools Day", emoji: "🃏" },
  { date: "2026-04-03", label: "Good Friday", emoji: "✝️" },
];

export function getHolidayForDate(dateStr: string): Holiday | undefined {
  return HOLIDAYS.find((h) => h.date === dateStr);
}