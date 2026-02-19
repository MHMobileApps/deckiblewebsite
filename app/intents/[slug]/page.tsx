import { notFound } from 'next/navigation';
import { DeckCard } from '@/components/DeckCard';
import { InstallCta } from '@/components/InstallCta';
import { byIntent, intents, IntentKey } from '@/lib/data';

export default function IntentPage({ params }: { params: { slug: IntentKey } }) {
  const intent = intents.find((item) => item.key === params.slug);
  if (!intent) return notFound();
  const items = byIntent(params.slug);

  return (
    <main className="container py-12">
      <h1 className="text-4xl font-bold">{intent.title}</h1>
      <p className="mt-2 max-w-2xl text-slate-600">{intent.description}</p>
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4">
        <p className="font-semibold">Suggested filters</p>
        <div className="mt-2 flex flex-wrap gap-2 text-sm">
          <span className="badge">Top rated</span>
          <span className="badge">Under $20</span>
          <span className="badge">Quick sessions</span>
          <span className="badge">New this week</span>
        </div>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map((deck) => <DeckCard key={deck.slug} deck={deck} />)}</div>
      <div className="mt-10">
        <InstallCta compact />
      </div>
    </main>
  );
}
