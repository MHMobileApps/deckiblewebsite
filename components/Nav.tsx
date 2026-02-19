import Link from 'next/link';
import { IntentPills } from '@/components/IntentPills';

export function Nav() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="text-xl font-bold">Deckible</Link>
        <nav className="flex gap-4 text-sm font-medium md:gap-6">
          <Link href="/explore">Explore</Link>
          <Link href="/marketplace">Marketplace</Link>
          <Link href="/free-decks">Free</Link>
          <Link href="/strategy" className="hidden md:inline">UX Strategy</Link>
        </nav>
      </div>
      <div className="container hidden pb-3 md:block">
        <IntentPills />
      </div>
    </header>
  );
}
