import { DeckCard } from '@/components/DeckCard';
import { decks } from '@/lib/data';

export default function FreeDecksPage() {
  const freeDecks = decks.filter((deck) => deck.price === 0 || deck.price <= 12);
  return (
    <main className="container py-12">
      <h1 className="text-4xl font-bold">Try Free & Low-Cost Decks</h1>
      <p className="mt-2 text-slate-600">Conversion gateway designed for first-session activation before app install.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{freeDecks.map((deck) => <DeckCard key={deck.slug} deck={deck} />)}</div>
    </main>
  );
}
