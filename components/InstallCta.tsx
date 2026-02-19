export function InstallCta({ compact = false }: { compact?: boolean }) {
  return (
    <aside className={`surface rounded-2xl ${compact ? 'p-4' : 'p-6'}`}>
      <p className="text-xs font-semibold uppercase tracking-widest text-violet-700">Get Deckible App</p>
      <h3 className="mt-2 text-xl font-bold">Open any deck instantly on mobile.</h3>
      <p className="mt-2 text-sm text-slate-700">Install, save your favorites, and continue where you left off across devices.</p>
      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        <button className="cta-gradient rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/30">Download app</button>
        <button className="rounded-xl border border-violet-200 bg-violet-50 px-4 py-3 text-sm font-semibold text-violet-800">Email me the link</button>
        <button className="rounded-xl border border-cyan-300 bg-cyan-50 px-4 py-3 text-sm font-semibold text-cyan-800">Try a free deck</button>
      </div>
    </aside>
  );
}
