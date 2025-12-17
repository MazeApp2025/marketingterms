import { BookOpen } from 'lucide-react';
import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Back to Homepage">
      <BookOpen className="h-6 w-6 text-primary" />
      <span className="font-headline text-xl font-bold text-primary hidden sm:inline-block">
        Learn Marketing Terms
      </span>
    </Link>
  );
}
