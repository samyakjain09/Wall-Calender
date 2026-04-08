import { getMonthLabel } from "../utils/calendar";

function Header({
  viewDate,
  hasActiveRange,
  rangeLabel,
  onPreviousMonth,
  onNextMonth,
  onResetMonth,
  theme,
  onThemeToggle,
}) {
  return (
    <header className="relative rounded-[2rem] border border-white/15 bg-[var(--panel-strong)] p-5 shadow-[0_24px_80px_rgba(15,23,42,0.18)] backdrop-blur-xl transition-transform duration-500 hover:-translate-y-1 sm:p-6">
      <div className="absolute left-8 right-8 top-0 flex -translate-y-1/2 items-center justify-center gap-6">
        <span className="h-4 w-4 rounded-full border border-white/40 bg-[var(--ring-chip)] shadow-[0_4px_14px_rgba(15,23,42,0.25)]" />
        <span className="h-4 w-4 rounded-full border border-white/40 bg-[var(--ring-chip)] shadow-[0_4px_14px_rgba(15,23,42,0.25)]" />
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.4em] text-[var(--text-muted)]">
            Modern Wall Planner
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-['Fraunces'] text-3xl tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {getMonthLabel(viewDate)}
            </h1>
            <button
              type="button"
              onClick={onResetMonth}
              className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-sm font-medium text-[var(--text-secondary)] transition hover:border-white/30 hover:bg-white/15"
            >
              Jump to today
            </button>
          </div>
          <p className="max-w-xl text-sm leading-6 text-[var(--text-secondary)]">
            {hasActiveRange
              ? `Selected range: ${rangeLabel}`
              : "Drag your attention across the month, mark a date span, and turn the calendar into a living trip, study, or project board."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 p-1">
            <button
              type="button"
              onClick={onPreviousMonth}
              className="rounded-full px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition hover:bg-white/10"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={onNextMonth}
              className="rounded-full px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition hover:bg-white/10"
            >
              Next
            </button>
          </div>

          <button
            type="button"
            onClick={onThemeToggle}
            className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition hover:-translate-y-0.5 hover:bg-white/15"
          >
            {theme === "light" ? "Dark mode" : "Light mode"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
