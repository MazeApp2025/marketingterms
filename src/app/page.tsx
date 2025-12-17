import { marketingTerms, groupTermsByCategory } from '@/lib/marketing-data';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Search } from '@/components/search';
import { Footer } from '@/components/footer';
import { BookCopy } from 'lucide-react';

export default function Home() {
  const groupedTerms = groupTermsByCategory(marketingTerms);
  const categories = Object.keys(groupedTerms).sort();

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="font-headline text-4xl sm:text-5xl font-bold text-primary tracking-tight">
              Learn Marketing Terms
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Your definitive guide to the essential marketing terms, concepts, and
              jargon in the world of marketing.
            </p>
          </div>

          <Search terms={marketingTerms} />

          <div className="mt-12 space-y-12">
            {categories.map((category) => (
              <section
                key={category}
                id={category.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}
              >
                <h2 className="text-3xl font-headline font-semibold text-primary/90 border-b-2 border-accent pb-3 mb-6">
                  {category}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                  {groupedTerms[category].map((term) => (
                    <Link
                      href={`/term/${term.id}`}
                      key={term.id}
                      className="group flex items-center gap-3 p-2 rounded-md transition-colors hover:bg-primary/5"
                    >
                      <BookCopy className="h-5 w-5 text-accent flex-shrink-0" />
                      <span className="text-lg text-foreground group-hover:text-primary transition-colors">
                        {term.term}
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
