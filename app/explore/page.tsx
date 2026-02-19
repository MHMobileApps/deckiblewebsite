import Link from 'next/link';
import { InstallCta } from '@/components/InstallCta';
import { intents } from '@/lib/data';

export default function ExplorePage() {
  return (
    <main className="container py-12">
      <h1 className="text-4xl font-bold">Explore Deckible by intent</h1>
      <p className="mt-3 max-w-3xl text-slate-600">People buy decks to solve a need in the moment. Organizing around intent lowers cognitive load and improves conversion because users immediately recognize their goal.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {intents.map((intent) => (
          <Link key={intent.key} href={`/intents/${intent.key}`} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-0.5">
            <h2 className="text-xl font-semibold">{intent.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{intent.description}</p>
            <p className="mt-4 text-sm font-semibold text-accent">Browse this journey →</p>
          </Link>
        ))}
      </div>
      <div className="mt-10">
        <InstallCta compact />
      </div>
    </main>
  );
}
