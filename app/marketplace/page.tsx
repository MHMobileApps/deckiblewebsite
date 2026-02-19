import { DeckCard } from '@/components/DeckCard';
import { decks } from '@/lib/data';

export default function MarketplacePage() {
  return (
    <main className="container py-12">
      <h1 className="text-4xl font-bold">Marketplace</h1>
      <p className="mt-2 text-slate-600">Premium product grid with richer cards, social proof, and concise metadata.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{decks.map((deck) => <DeckCard key={deck.slug} deck={deck} />)}</div>
    </main>
  );
}
