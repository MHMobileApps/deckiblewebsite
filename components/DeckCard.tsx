import Link from 'next/link';
import { creators } from '@/lib/data';

type Props = {
  deck: {
    slug: string; title: string; creator: string; price: number; rating: number; reviews: number; image: string; tags: readonly string[];
  }
};

export function DeckCard({ deck }: Props) {
  const creator = creators.find((c) => c.slug === deck.creator);
  return (
    <Link href={`/decks/${deck.slug}`} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition hover:-translate-y-1">
      <div className="h-40 bg-cover bg-center" style={{ backgroundImage: `url(${deck.image})` }} />
      <div className="space-y-2 p-4">
        <p className="text-xs font-semibold uppercase text-accent">{creator?.name}</p>
        <h3 className="line-clamp-2 font-semibold">{deck.title}</h3>
        <div className="flex gap-2">{deck.tags.slice(0,2).map((tag) => <span key={tag} className="badge">{tag}</span>)}</div>
        <p className="text-sm text-slate-600">⭐ {deck.rating} ({deck.reviews})</p>
        <p className="font-semibold">{deck.price === 0 ? 'Free' : `$${deck.price}`}</p>
      </div>
    </Link>
  );
}
