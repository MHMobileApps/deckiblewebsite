import Link from 'next/link';
import { intents } from '@/lib/data';

export function IntentPills() {
  return (
    <div className="flex flex-wrap gap-2">
      {intents.map((intent) => (
        <Link key={intent.key} href={`/intents/${intent.key}`} className="badge transition hover:-translate-y-0.5 hover:border-violet-300 hover:bg-violet-100">
          {intent.title}
        </Link>
      ))}
    </div>
  );
}
