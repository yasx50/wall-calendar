import { MonthTheme } from "@/types/calendar";

export interface MonthMeta {
  imageUrl: string;
  theme: MonthTheme;
  label: string; // short mood/season label
}

// Unsplash static images — no API key needed
export const MONTH_DATA: MonthMeta[] = [
  {
    label: "Winter Frost",
    imageUrl:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80",
    theme: { accent: "#3B82F6", rangeColor: "#DBEAFE", textOnAccent: "#fff" },
  },
  {
    label: "Misty Mountains",
    imageUrl:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    theme: { accent: "#6366F1", rangeColor: "#E0E7FF", textOnAccent: "#fff" },
  },
  {
    label: "Spring Blossoms",
    imageUrl:
      "https://images.unsplash.com/photo-1490750967868-88df5691cc19?w=800&q=80",
    theme: { accent: "#EC4899", rangeColor: "#FCE7F3", textOnAccent: "#fff" },
  },
  {
    label: "Fresh Greens",
    imageUrl:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80",
    theme: { accent: "#22C55E", rangeColor: "#DCFCE7", textOnAccent: "#fff" },
  },
  {
    label: "Golden Fields",
    imageUrl:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&q=80",
    theme: { accent: "#F59E0B", rangeColor: "#FEF3C7", textOnAccent: "#fff" },
  },
  {
    label: "Summer Ocean",
    imageUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    theme: { accent: "#0EA5E9", rangeColor: "#E0F2FE", textOnAccent: "#fff" },
  },
  {
    label: "Lavender Dusk",
    imageUrl:
      "https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=800&q=80",
    theme: { accent: "#8B5CF6", rangeColor: "#EDE9FE", textOnAccent: "#fff" },
  },
  {
    label: "Late Summer",
    imageUrl:
      "https://images.unsplash.com/photo-1473773508845-188df298d2d1?w=800&q=80",
    theme: { accent: "#F97316", rangeColor: "#FFEDD5", textOnAccent: "#fff" },
  },
  {
    label: "Autumn Gold",
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    theme: { accent: "#D97706", rangeColor: "#FEF3C7", textOnAccent: "#fff" },
  },
  {
    label: "Harvest Moon",
    imageUrl:
      "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&q=80",
    theme: { accent: "#B45309", rangeColor: "#FEF9C3", textOnAccent: "#fff" },
  },
  {
    label: "First Snow",
    imageUrl:
      "https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=800&q=80",
    theme: { accent: "#64748B", rangeColor: "#F1F5F9", textOnAccent: "#fff" },
  },
  {
    label: "Winter Lights",
    imageUrl:
      "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80",
    theme: { accent: "#DC2626", rangeColor: "#FEE2E2", textOnAccent: "#fff" },
  },
];

export function getMonthMeta(monthIndex: number): MonthMeta {
  return MONTH_DATA[monthIndex] ?? MONTH_DATA[0];
}