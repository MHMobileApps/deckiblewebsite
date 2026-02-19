import Link from 'next/link';
import { DeckCard } from '@/components/DeckCard';
import { InstallCta } from '@/components/InstallCta';
import { decks, intents } from '@/lib/data';

export default function Home() {
  return (
    <main>
      <section className="container py-16">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-700">Deckible Marketplace</p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">Browse decks by outcome, not by confusing category trees.</h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-700">A premium creator marketplace for coaching, facilitation, relationships, play, spirituality, and growth. Start with intent and discover faster.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/explore" className="cta-gradient rounded-xl px-5 py-3 font-semibold text-white shadow-lg shadow-violet-500/30">Start with intent</Link>
          <Link href="/marketplace" className="rounded-xl border border-violet-200 bg-violet-50 px-5 py-3 font-semibold text-violet-800">Browse all decks</Link>
        </div>
      </section>

      <section className="container py-4">
        <h2 className="text-2xl font-bold">Primary journeys</h2>
        <p className="mt-1 text-slate-600">Each journey maps to a motivation users already have before they arrive.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {intents.map((intent) => (
            <Link key={intent.key} href={`/intents/${intent.key}`} className="surface rounded-2xl p-5 transition hover:-translate-y-0.5 hover:shadow-[0_18px_35px_rgba(91,33,182,0.16)]">
              <h3 className="font-semibold">{intent.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{intent.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container py-12">
        <div className="mb-4 flex items-center justify-between"><h2 className="text-2xl font-bold">Trending now</h2><Link href="/marketplace" className="font-semibold text-violet-700">See all</Link></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{decks.slice(0, 6).map((deck) => <DeckCard key={deck.slug} deck={deck} />)}</div>
      </section>

      <section className="container pb-16">
        <InstallCta />
      </section>
    </main>
  );
}
