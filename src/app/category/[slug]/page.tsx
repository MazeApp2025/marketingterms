import { marketingTerms } from '@/lib/marketing-data';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { BookCopy } from 'lucide-react';
import type { Metadata } from 'next';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

type CategoryPageProps = {
  params: { slug: string };
};

const getCategoryFromSlug = (slug: string) => {
  const decodedSlug = decodeURIComponent(slug);
  const category = [...new Set(marketingTerms.map((term) => term.category))].find(
    (cat) => cat.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-') === decodedSlug
  );
  return category;
};

export async function generateStaticParams() {
  const categories = [...new Set(marketingTerms.map((term) => term.category))];
  return categories.map((category) => ({
    slug: category.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-'),
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const categoryName = getCategoryFromSlug(params.slug);
  const baseUrl = process.env.CANONICAL_BASE_URL || 'https://' + process.env.VERCEL_URL;

  if (!categoryName) {
    return {
      title: 'Category Not Found',
    };
  }

  const title = `${categoryName} | Learn Marketing Terms`;
  const description = `Browse all marketing terms in the ${categoryName} category.`;
  const canonicalUrl = `${baseUrl}/category/${params.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
    },
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const categoryName = getCategoryFromSlug(params.slug);

  if (!categoryName) {
    notFound();
  }

  const termsInCategory = marketingTerms
    .filter((term) => term.category === categoryName)
    .sort((a, b) => a.term.localeCompare(b.term));

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="max-w-4xl mx-auto">
          <Breadcrumb className="mb-4">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{categoryName}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="text-4xl font-headline font-bold text-primary mb-8">
            {categoryName}
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
            {termsInCategory.map((term) => (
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
        </div>
      </main>
      <Footer />
    </div>
  );
}
