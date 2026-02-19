import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DeckCard } from '@/components/DeckCard';
import { creators, decks } from '@/lib/data';

export function generateMetadata({ params }: { params: { slug: string } }) {
  const deck = decks.find((d) => d.slug === params.slug);
  if (!deck) return {};
  return {
    title: `${deck.title} | Deckible`,
    description: `${deck.title} is a premium interactive deck on Deckible.`,
    openGraph: {
      title: deck.title,
      description: `Rated ${deck.rating} by ${deck.reviews} people.`,
      images: [{ url: deck.image }]
    }
  };
}

export default function DeckDetail({ params }: { params: { slug: string } }) {
  const deck = decks.find((d) => d.slug === params.slug);
  if (!deck) return notFound();
  const creator = creators.find((c) => c.slug === deck.creator);
  const related = decks.filter((item) => item.intent === deck.intent && item.slug !== deck.slug).slice(0, 3);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: deck.title,
    image: deck.image,
    brand: 'Deckible',
    offers: { '@type': 'Offer', priceCurrency: 'USD', price: deck.price, availability: 'https://schema.org/InStock' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: deck.rating, reviewCount: deck.reviews }
  };

  return (
    <main className="container py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="h-96 rounded-3xl bg-cover bg-center shadow-soft" style={{ backgroundImage: `url(${deck.image})` }} />
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-violet-700">Premium Deck</p>
          <h1 className="mt-2 text-4xl font-bold">{deck.title}</h1>
          <p className="mt-2 text-slate-700">By <Link className="font-semibold text-violet-700" href={`/creators/${creator?.slug}`}>{creator?.name}</Link></p>
          <p className="mt-4 text-2xl font-bold">{deck.price === 0 ? 'Free' : `$${deck.price}`}</p>
          <p className="mt-2 text-sm text-slate-600">⭐ {deck.rating} ({deck.reviews} reviews)</p>
          <div className="mt-6 flex flex-wrap gap-2">{deck.tags.map((tag) => <span className="badge" key={tag}>{tag}</span>)}</div>
          <div className="mt-8 space-y-3">
            <a href="#" className="cta-gradient block w-full rounded-xl px-5 py-3 text-center font-semibold text-white shadow-lg shadow-violet-500/30">Download App to Unlock</a>
            <a href="#" className="block w-full rounded-xl border border-violet-200 bg-violet-50 px-5 py-3 text-center font-semibold text-violet-800">Email me this deck link</a>
            <a href="#" className="block w-full rounded-xl border border-cyan-300 bg-cyan-50 px-5 py-3 text-center font-semibold text-cyan-800">Try free sample cards</a>
          </div>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">More in this journey</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{related.map((item) => <DeckCard key={item.slug} deck={item} />)}</div>
      </section>
    </main>
  );
}
