import { useEffect, useMemo, useState } from "react";
import CalendarGrid from "./CalendarGrid";
import Header from "./Header";
import NotesPanel from "./NotesPanel";
import {
  formatRangeLabel,
  formatStorageKey,
  getRangeKeys,
  getToday,
  normalizeRange,
} from "../utils/calendar";

const NOTES_STORAGE_KEY = "wall-calendar-notes";

function Calendar({ heroImage, theme, onThemeToggle }) {
  const today = useMemo(() => getToday(), []);
  const [viewDate, setViewDate] = useState(today);
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [notesByDate, setNotesByDate] = useState(() => {
    const savedNotes = localStorage.getItem(NOTES_STORAGE_KEY);
    return savedNotes ? JSON.parse(savedNotes) : {};
  });

  useEffect(() => {
    localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notesByDate));
  }, [notesByDate]);

  const previewRange = useMemo(() => {
    if (!startDate || endDate || !hoverDate) {
      return { start: startDate, end: endDate };
    }

    return normalizeRange(startDate, hoverDate);
  }, [endDate, hoverDate, startDate]);

  const selectedRange = useMemo(
    () => normalizeRange(startDate, endDate),
    [endDate, startDate],
  );

  const selectedKeys = useMemo(
    () => getRangeKeys(selectedRange.start, selectedRange.end),
    [selectedRange.end, selectedRange.start],
  );

  const selectedLabel = useMemo(
    () => formatRangeLabel(selectedRange.start, selectedRange.end),
    [selectedRange.end, selectedRange.start],
  );

  const hasActiveRange = Boolean(selectedRange.start);

  function handleSelectDate(date) {
    const pickedDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());

    if (!startDate || (startDate && endDate)) {
      setStartDate(pickedDate);
      setEndDate(null);
      setHoverDate(null);
      setViewDate(new Date(pickedDate.getFullYear(), pickedDate.getMonth(), 1));
      return;
    }

    const nextRange = normalizeRange(startDate, pickedDate);
    setStartDate(nextRange.start);
    setEndDate(nextRange.end);
    setHoverDate(null);
  }

  function handleSaveNote() {
    const trimmedNote = noteDraft.trim();

    if (!trimmedNote || selectedKeys.length === 0) {
      return;
    }

    setNotesByDate((currentNotes) => {
      const updatedNotes = { ...currentNotes };

      selectedKeys.forEach((key) => {
        const existingNotes = updatedNotes[key] ?? [];
        updatedNotes[key] = [
          {
            id: `${key}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            text: trimmedNote,
          },
          ...existingNotes,
        ];
      });

      return updatedNotes;
    });

    setNoteDraft("");
  }

  function handleDeleteNote(key, noteId) {
    setNotesByDate((currentNotes) => {
      const nextNotes = { ...currentNotes };
      nextNotes[key] = (nextNotes[key] ?? []).filter((note) => note.id !== noteId);

      if (nextNotes[key].length === 0) {
        delete nextNotes[key];
      }

      return nextNotes;
    });
  }

  function handleClearSelection() {
    setStartDate(today);
    setEndDate(null);
    setHoverDate(null);
    setNoteDraft("");
    setViewDate(today);
  }

  function shiftMonth(offset) {
    setViewDate(
      (currentDate) =>
        new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1),
    );
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_1.55fr_1fr]">
      <section className="relative overflow-hidden rounded-[2.25rem] border border-white/20 bg-[var(--panel)] shadow-[0_28px_80px_rgba(15,23,42,0.18)]">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.12),rgba(15,23,42,0.72))]" />
        <div className="relative flex min-h-[320px] flex-col justify-between p-6 sm:min-h-[380px] sm:p-8">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/90 backdrop-blur-md">
            Wall Edition
          </div>

          <div className="space-y-4 text-white">
            <div className="space-y-2">
              <p className="text-sm uppercase tracking-[0.35em] text-white/70">
                Visual anchor
              </p>
              <h2 className="font-['Fraunces'] text-4xl leading-tight sm:text-5xl">
                Hang your month in plain sight.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-white/78">
              A tactile-inspired calendar with elegant date picking, sticky notes,
              and a calm dashboard feel that adapts from desktop walls to mobile palms.
            </p>

            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                ["Range", "Click once to start, again to finish"],
                ["Notes", "Saved locally for dates and spans"],
                ["Theme", theme === "light" ? "Warm daylight palette" : "Nocturne glass palette"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-md"
                >
                  <p className="text-[11px] uppercase tracking-[0.25em] text-white/60">
                    {label}
                  </p>
                  <p className="mt-2 text-sm font-medium text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="space-y-6">
        <Header
          viewDate={viewDate}
          hasActiveRange={hasActiveRange}
          rangeLabel={selectedLabel}
          onPreviousMonth={() => shiftMonth(-1)}
          onNextMonth={() => shiftMonth(1)}
          onResetMonth={() => {
            setViewDate(today);
            setStartDate(today);
            setEndDate(null);
            setHoverDate(null);
          }}
          theme={theme}
          onThemeToggle={onThemeToggle}
        />

        <CalendarGrid
          viewDate={viewDate}
          startDate={startDate}
          endDate={endDate}
          previewRange={previewRange}
          today={today}
          notesByDate={notesByDate}
          getNoteKey={formatStorageKey}
          onSelectDate={handleSelectDate}
          onHoverDate={(date) => {
            if (startDate && !endDate) {
              setHoverDate(new Date(date.getFullYear(), date.getMonth(), date.getDate()));
            }
          }}
        />
      </div>

      <NotesPanel
        selectedLabel={selectedLabel}
        selectedKeys={selectedKeys}
        notesByDate={notesByDate}
        noteDraft={noteDraft}
        onDraftChange={setNoteDraft}
        onSaveNote={handleSaveNote}
        onDeleteNote={handleDeleteNote}
        onClearSelection={handleClearSelection}
      />
    </div>
  );
}

export default Calendar;
