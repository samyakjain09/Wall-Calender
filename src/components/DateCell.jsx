import { isSameDay } from "../utils/calendar";

function DateCell({
  cell,
  startDate,
  endDate,
  previewRange,
  today,
  noteCount,
  onSelectDate,
  onHoverDate,
}) {
  const { date, currentMonth } = cell;
  const previewStart = previewRange?.start ?? startDate;
  const previewEnd = previewRange?.end ?? endDate;

  const isStart = isSameDay(date, previewStart);
  const isEnd = isSameDay(date, previewEnd);
  const isInRange =
    previewStart &&
    previewEnd &&
    date.getTime() > previewStart.getTime() &&
    date.getTime() < previewEnd.getTime();
  const isToday = isSameDay(date, today);
  const isSingleSelected = isStart && !previewEnd;

  return (
    <button
      type="button"
      onClick={() => onSelectDate(date)}
      onMouseEnter={() => onHoverDate(date)}
      onFocus={() => onHoverDate(date)}
      className={`group relative min-h-24 rounded-[1.6rem] border px-3 py-3 text-left transition duration-300 ease-out sm:min-h-28 ${
        currentMonth
          ? "border-white/12 bg-[var(--cell-bg)] text-[var(--text-primary)] hover:-translate-y-1 hover:border-white/25 hover:bg-[var(--cell-bg-hover)]"
          : "border-transparent bg-transparent text-[var(--text-faint)] hover:bg-white/5"
      } ${isInRange ? "scale-[1.01] border-[var(--range-soft-border)] bg-[var(--range-soft)]" : ""} ${
        isStart || isEnd || isSingleSelected
          ? "border-transparent bg-[var(--range-strong)] text-white shadow-[0_14px_32px_rgba(14,116,144,0.28)]"
          : ""
      }`}
    >
      <span
        className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold transition ${
          isStart || isEnd || isSingleSelected
            ? "bg-white/16 text-white"
            : "bg-white/0 text-current group-hover:bg-white/10"
        }`}
      >
        {date.getDate()}
      </span>

      <div className="mt-3 flex items-end justify-between">
        <div className="space-y-2">
          {isToday && (
            <span className="inline-flex rounded-full border border-[var(--today-border)] bg-[var(--today-bg)] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--today-text)]">
              Today
            </span>
          )}
          {!currentMonth && (
            <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--text-faint)]">
              Adjacent
            </p>
          )}
        </div>

        {noteCount > 0 && (
          <span className="inline-flex min-w-7 items-center justify-center rounded-full bg-[var(--note-chip)] px-2 py-1 text-[11px] font-semibold text-[var(--note-chip-text)]">
            {noteCount}
          </span>
        )}
      </div>
    </button>
  );
}

export default DateCell;
