import DateCell from "./DateCell";
import { DAYS_OF_WEEK, createMonthMatrix } from "../utils/calendar";

function CalendarGrid(props) {
  const cells = createMonthMatrix(props.viewDate);

  return (
    <section className="rounded-[2rem] border border-white/15 bg-[var(--panel)] p-4 shadow-[0_24px_80px_rgba(15,23,42,0.14)] backdrop-blur-xl sm:p-6">
      <div className="mb-4 grid grid-cols-7 gap-2 sm:gap-3">
        {DAYS_OF_WEEK.map((day) => (
          <div
            key={day}
            className="rounded-2xl border border-white/10 bg-white/5 px-2 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.25em] text-[var(--text-muted)] sm:text-xs"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2 sm:gap-3">
        {cells.map((cell) => (
          <DateCell
            key={cell.date.toISOString()}
            cell={cell}
            startDate={props.startDate}
            endDate={props.endDate}
            previewRange={props.previewRange}
            today={props.today}
            noteCount={props.notesByDate[props.getNoteKey(cell.date)]?.length ?? 0}
            onSelectDate={props.onSelectDate}
            onHoverDate={props.onHoverDate}
          />
        ))}
      </div>
    </section>
  );
}

export default CalendarGrid;
