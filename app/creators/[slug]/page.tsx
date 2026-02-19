import { notFound } from 'next/navigation';
import { DeckCard } from '@/components/DeckCard';
import { byCreator, creators } from '@/lib/data';

export default function CreatorPage({ params }: { params: { slug: string } }) {
  const creator = creators.find((c) => c.slug === params.slug);
  if (!creator) return notFound();
  const decks = byCreator(creator.slug);

  return (
    <main className="container py-12">
      <h1 className="text-4xl font-bold">{creator.name}</h1>
      <p className="mt-2 text-slate-600">{creator.specialty} · {creator.followers.toLocaleString()} followers</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{decks.map((deck) => <DeckCard key={deck.slug} deck={deck} />)}</div>
    </main>
  );
}
