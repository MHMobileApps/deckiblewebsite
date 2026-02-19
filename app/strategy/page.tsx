export default function StrategyPage() {
  return (
    <main className="container py-12">
      <h1 className="text-4xl font-bold">UX Audit + Redesign Blueprint</h1>
      <p className="mt-3 max-w-3xl text-slate-600">The redesign moves Deckible from a content catalog pattern to a premium creator marketplace pattern (App Store × Notion templates × Masterclass). Structure is now intent-first and conversion-aware.</p>

      <section className="mt-8 space-y-3">
        <h2 className="text-2xl font-semibold">Top 10 UX problems</h2>
        <ol className="list-decimal space-y-2 pl-5 text-slate-700">
          <li>Flat taxonomy forces users to decode labels before seeing value.</li>
          <li>No clear hierarchy between “discover”, “learn”, and “buy”.</li>
          <li>Deck cards under-communicate trust (ratings, outcomes, creator credibility).</li>
          <li>Deck detail pages look informational, not transactional.</li>
          <li>Mobile users lack guided exploration and progressive filtering.</li>
          <li>Free decks are discoverable, but not framed as activation funnels.</li>
          <li>Creator pages don’t consistently signal authority and catalog breadth.</li>
          <li>Cross-sell loops are weak after opening a deck page.</li>
          <li>App install CTA appears too late or inconsistently.</li>
          <li>Blog and marketplace journeys feel disconnected.</li>
        </ol>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-2xl font-semibold">Quick wins vs structural changes</h2>
        <p className="text-slate-700"><strong>Quick wins:</strong> richer cards, persistent install/email/free-sample CTAs, creator metadata, and related-deck recirculation.</p>
        <p className="text-slate-700"><strong>Structural:</strong> intent-first IA, Explore hub as default entry, productized deck template, and creator-led trust architecture.</p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-2xl font-semibold">Why the intent model works (psychology)</h2>
        <ul className="list-disc space-y-2 pl-5 text-slate-700">
          <li>Uses recognition over recall: users pick goals they already understand.</li>
          <li>Reduces decision fatigue: six routes vs dozens of taxonomic branches.</li>
          <li>Improves relevance perception: “this is for me” appears earlier.</li>
          <li>Increases momentum: intent page → product page → app install in fewer steps.</li>
        </ul>
      </section>
    </main>
  );
}
