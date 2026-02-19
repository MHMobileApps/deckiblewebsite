import type { Metadata } from 'next';
import './globals.css';
import { Nav } from '@/components/Nav';

export const metadata: Metadata = {
  title: 'Deckible — Premium Interactive Deck Marketplace',
  description: 'Discover premium digital card decks by intent: improve, work, connect, create, celebrate, and intimate.',
  openGraph: {
    title: 'Deckible Marketplace Redesign',
    description: 'Intent-first deck discovery and premium creator marketplace experience.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        {children}
      </body>
    </html>
  );
}
