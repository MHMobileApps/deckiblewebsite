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
    <Link href={`/decks/${deck.slug}`} className="group surface overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(91,33,182,0.18)]">
      <div className="relative h-40 bg-cover bg-center" style={{ backgroundImage: `url(${deck.image})` }}>
        <div className="absolute inset-0 bg-gradient-to-t from-violet-900/30 via-transparent to-transparent opacity-80" />
      </div>
      <div className="space-y-2 p-4">
        <p className="text-xs font-semibold uppercase text-violet-700">{creator?.name}</p>
        <h3 className="line-clamp-2 font-semibold">{deck.title}</h3>
        <div className="flex gap-2">{deck.tags.slice(0,2).map((tag) => <span key={tag} className="badge">{tag}</span>)}</div>
        <p className="text-sm text-slate-600">⭐ {deck.rating} ({deck.reviews})</p>
        <p className="font-semibold text-violet-800">{deck.price === 0 ? 'Free' : `$${deck.price}`}</p>
      </div>
    </Link>
  );
}
