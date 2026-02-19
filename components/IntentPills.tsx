import Link from 'next/link';
import { intents } from '@/lib/data';

export function IntentPills() {
  return (
    <div className="flex flex-wrap gap-2">
      {intents.map((intent) => (
        <Link key={intent.key} href={`/intents/${intent.key}`} className="badge hover:bg-slate-200">
          {intent.title}
        </Link>
      ))}
    </div>
  );
}
