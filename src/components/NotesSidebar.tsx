import { useState, useEffect } from "react";
import { format } from "date-fns";
import { PencilLine, Trash2, StickyNote } from "lucide-react";
import type { DateRange } from "@/hooks/useCalendar";

type NotesSidebarProps = {
  notes: Record<string, string>;
  saveNote: (key: string, content: string) => void;
  range: DateRange;
  currentMonth: Date;
  themeData: { accent: string };
  clearRange: () => void;
};

export function NotesSidebar({ notes, saveNote, range, currentMonth, themeData, clearRange }: NotesSidebarProps) {
  const [content, setContent] = useState("");
  
  // Decide the active key Based on selection
  let activeKey = format(currentMonth, "yyyy-MM");
  let activeTitle = `${format(currentMonth, "MMMM")} Notes`;

  if (range.start && range.end) {
    const startStr = format(range.start, "MMM do");
    const endStr = format(range.end, "MMM do");
    activeKey = `range_${format(range.start, "yyyy-MM-dd")}_${format(range.end, "yyyy-MM-dd")}`;
    activeTitle = `${startStr} - ${endStr}`;
  } else if (range.start) {
    activeKey = `date_${format(range.start, "yyyy-MM-dd")}`;
    activeTitle = format(range.start, "MMMM do, yyyy");
  }

  // Effect to load note when active key changes
  useEffect(() => {
    setContent(notes[activeKey] || "");
  }, [activeKey, notes]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    saveNote(activeKey, e.target.value);
  };

  const handleClear = () => {
    setContent("");
    saveNote(activeKey, "");
  };

  return (
    <div className="flex flex-col h-full bg-white/5 rounded-2xl p-4 sm:p-6 border border-white/5 relative group">
      
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <StickyNote className={`w-5 h-5 ${themeData.accent}`} />
          <h3 className="text-lg font-medium tracking-wide">
            {activeTitle}
          </h3>
        </div>
        <div className="flex items-center space-x-2">
          {(range.start || range.end) && (
            <button 
              onClick={clearRange}
              className="text-xs px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white/80"
            >
              Clear Selection
            </button>
          )}
          {content && (
            <button 
              onClick={handleClear}
              className="p-1.5 rounded-full hover:bg-rose-500/20 text-white/40 hover:text-rose-400 transition-colors"
               title="Clear Note"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 relative">
        <textarea
          value={content}
          onChange={handleChange}
          placeholder={`Add your notes for ${activeTitle}...`}
          className="w-full h-full bg-transparent resize-none outline-none text-white/90 placeholder:text-white/20 leading-relaxed font-light custom-scrollbar"
        />
        {!content && (
          <div className="absolute inset-x-0 bottom-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity flex justify-end pb-2">
             <PencilLine className="w-4 h-4 text-white/20" />
          </div>
        )}
      </div>
    </div>
  );
}
