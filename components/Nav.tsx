import Link from 'next/link';
import { IntentPills } from '@/components/IntentPills';

export function Nav() {
  return (
    <header className="sticky top-0 z-30 border-b border-violet-200 bg-white/90 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="text-xl font-bold text-violet-800">Deckible</Link>
        <nav className="flex gap-4 text-sm font-medium md:gap-6">
          <Link href="/explore" className="transition hover:text-violet-700">Explore</Link>
          <Link href="/marketplace" className="transition hover:text-violet-700">Marketplace</Link>
          <Link href="/free-decks" className="transition hover:text-violet-700">Free</Link>
          <Link href="/strategy" className="hidden transition hover:text-violet-700 md:inline">UX Strategy</Link>
        </nav>
      </div>
      <div className="container hidden pb-3 md:block">
        <IntentPills />
      </div>
    </header>
  );
}
