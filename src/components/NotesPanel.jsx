function NotesPanel({
  selectedLabel,
  selectedKeys,
  notesByDate,
  noteDraft,
  onDraftChange,
  onSaveNote,
  onDeleteNote,
  onClearSelection,
}) {
  const notes = selectedKeys.flatMap((key) =>
    (notesByDate[key] ?? []).map((entry) => ({ ...entry, key })),
  );

  return (
    <aside className="rounded-[2rem] border border-white/15 bg-[var(--panel)] p-5 shadow-[0_24px_80px_rgba(15,23,42,0.14)] backdrop-blur-xl sm:p-6">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--text-muted)]">
          Notes & Plans
        </p>
        <h2 className="font-['Fraunces'] text-2xl text-[var(--text-primary)]">
          {selectedLabel}
        </h2>
        <p className="text-sm leading-6 text-[var(--text-secondary)]">
          Add a note to a single date or attach the same plan across the entire selected range. Everything is saved locally in your browser.
        </p>
      </div>

      <div className="mt-6 space-y-4">
        <textarea
          value={noteDraft}
          onChange={(event) => onDraftChange(event.target.value)}
          placeholder="Write a reminder, goal, travel plan, deadline, or celebration note..."
          className="min-h-32 w-full rounded-[1.5rem] border border-white/12 bg-white/8 px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-faint)] focus:border-[var(--focus-ring)] focus:bg-white/12"
        />

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onSaveNote}
            disabled={!selectedKeys.length || !noteDraft.trim()}
            className="rounded-full bg-[var(--range-strong)] px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(14,116,144,0.3)] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
          >
            Save note
          </button>

          <button
            type="button"
            onClick={onClearSelection}
            className="rounded-full border border-white/15 bg-white/8 px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-white/12"
          >
            Clear selection
          </button>
        </div>
      </div>

      <div className="mt-8 space-y-3">
        {notes.length === 0 ? (
          <div className="rounded-[1.5rem] border border-dashed border-white/16 bg-white/6 px-4 py-5 text-sm text-[var(--text-secondary)]">
            Notes will appear here once you save one for the selected day or range.
          </div>
        ) : (
          notes.map((note) => (
            <article
              key={note.id}
              className="rounded-[1.5rem] border border-white/12 bg-white/8 p-4 transition hover:-translate-y-0.5 hover:bg-white/12"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-[var(--text-muted)]">
                    {note.key}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[var(--text-primary)]">
                    {note.text}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteNote(note.key, note.id)}
                  className="rounded-full border border-white/12 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)] transition hover:bg-white/10"
                >
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </aside>
  );
}

export default NotesPanel;
