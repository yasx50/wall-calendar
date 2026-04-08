"use client";

import { format } from "date-fns";
import { StickyNote, Trash2, Save } from "lucide-react";
import { MonthTheme } from "@/types/calendar";
import { useState, useEffect } from "react";

interface NotesPanelProps {
  rangeStart: Date | null;
  rangeEnd: Date | null;
  activeNote: string;
  theme: MonthTheme;
  onSave: (content: string) => void;
  onClearRange: () => void;
}

export default function NotesPanel({
  rangeStart,
  rangeEnd,
  activeNote,
  theme,
  onSave,
  onClearRange,
}: NotesPanelProps) {
  const [draft, setDraft] = useState(activeNote);
  const [saved, setSaved] = useState(false);

  // Sync draft when active note changes (different range selected)
  useEffect(() => {
    setDraft(activeNote);
    setSaved(false);
  }, [activeNote]);

  const handleSave = () => {
    onSave(draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const hasRange = rangeStart !== null;
  const hasCompleteRange = rangeStart !== null && rangeEnd !== null;

  const rangeLabel = hasCompleteRange
    ? `${format(rangeStart!, "MMM d")} – ${format(rangeEnd!, "MMM d, yyyy")}`
    : hasRange
    ? `${format(rangeStart!, "MMM d, yyyy")} — select end date`
    : null;

  return (
    <div
      className="rounded-2xl border p-5 flex flex-col gap-4 h-full"
      style={{ borderColor: `${theme.accent}30` }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <StickyNote size={18} style={{ color: theme.accent }} />
          <span className="font-semibold text-sm">Notes</span>
        </div>

        {hasRange && (
          <button
            onClick={onClearRange}
            className="text-xs text-gray-400 hover:text-red-400 flex items-center gap-1 transition-colors"
          >
            <Trash2 size={13} />
            Clear
          </button>
        )}
      </div>

      {/* Range badge */}
      {rangeLabel && (
        <div
          className="text-xs font-medium px-3 py-1.5 rounded-full w-fit"
          style={{
            backgroundColor: theme.rangeColor,
            color: theme.accent,
          }}
        >
          {rangeLabel}
        </div>
      )}

      {/* Textarea or placeholder */}
      {hasCompleteRange ? (
        <>
          <textarea
            className="flex-1 min-h-[160px] w-full resize-none rounded-xl border p-3 text-sm
              bg-gray-50 dark:bg-gray-900
              border-gray-200 dark:border-gray-700
              focus:outline-none focus:ring-2 transition-all"
            style={
              {
                "--tw-ring-color": theme.accent,
              } as React.CSSProperties
            }