export function InstallCta({ compact = false }: { compact?: boolean }) {
  return (
    <aside className={`rounded-2xl border border-slate-200 bg-white shadow-soft ${compact ? 'p-4' : 'p-6'}`}>
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">Get Deckible App</p>
      <h3 className="mt-2 text-xl font-bold">Open any deck instantly on mobile.</h3>
      <p className="mt-2 text-sm text-slate-600">Install, save your favorites, and continue where you left off across devices.</p>
      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        <button className="rounded-xl bg-ink px-4 py-3 text-sm font-semibold text-white">Download app</button>
        <button className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold">Email me the link</button>
        <button className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">Try a free deck</button>
      </div>
    </aside>
  );
}
