import { marketingTerms, getTermById } from '@/lib/marketing-data';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Lightbulb,
  AlertTriangle,
  Link2,
  BookCopy,
} from 'lucide-react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { getTermById as getRelatedTerm } from '@/lib/marketing-data'; // alias for clarity

type TermPageProps = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return marketingTerms.map((term) => ({
    slug: term.id,
  }));
}

export async function generateMetadata({
  params,
}: TermPageProps): Promise<Metadata> {
  const term = getTermById(params.slug);
  const baseUrl = process.env.CANONICAL_BASE_URL || 'https://' + process.env.VERCEL_URL;

  if (!term) {
    return {
      title: 'Term Not Found',
      description: 'The requested marketing term was not found.',
    };
  }
  
  const canonicalUrl = `${baseUrl}/term/${term.id}`;
  const title = `${term.term}: Definition and Example | Learn Marketing Terms`;
  const description = `Learn the definition of the marketing term "${
    term.term
  }". ${term.definition.substring(0, 150)}...`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: title,
      description: description,
      type: 'article',
      url: canonicalUrl,
    },
    twitter: {
      card: 'summary',
      title: title,
      description: description,
    },
  };
}

export default function TermPage({ params }: TermPageProps) {
  const term = getTermById(params.slug);

  if (!term) {
    notFound();
  }

  const relatedTermObjects = term.relatedTerms
    .map((id) => getRelatedTerm(id))
    .filter((t) => t !== undefined);
  
  const categorySlug = term.category.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
  const baseUrl = process.env.CANONICAL_BASE_URL || 'https://' + process.env.VERCEL_URL;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    name: term.term,
    description: term.definition,
    inDefinedTermSet: baseUrl,
  };
  
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': baseUrl,
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': term.category,
        'item': `${baseUrl}/category/${categorySlug}`,
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': term.term,
        'item': `${baseUrl}/term/${term.id}`,
      },
    ],
  };


  return (
    <div className="flex flex-col min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="max-w-3xl mx-auto">
          <Breadcrumb className="mb-4">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href={`/category/${categorySlug}`}>{term.category}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{term.term}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          
          <div className="mb-8">
            <Link href={`/category/${categorySlug}`} className="no-underline">
                <Badge
                variant="secondary"
                className="bg-accent/20 text-accent-foreground border-accent/30 hover:bg-accent/30 transition-colors"
              >
                {term.category}
              </Badge>
            </Link>
            <h1 className="mt-2 font-headline text-4xl sm:text-5xl font-bold text-primary">
              {term.term}
            </h1>
          </div>

          <div className="space-y-6">
            <Card className="shadow-md">
              <CardHeader className="flex-row items-center gap-3 space-y-0">
                <BookCopy className="w-6 h-6 text-accent" />
                <CardTitle className="font-headline text-2xl text-primary">
                  Definition
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-foreground/90 leading-relaxed">
                  {term.definition}
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-md">
              <CardHeader className="flex-row items-center gap-3 space-y-0">
                <Lightbulb className="w-6 h-6 text-accent" />
                <CardTitle className="font-headline text-2xl text-primary">
                  Contextual Example
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-foreground/90 leading-relaxed">
                  {term.example}
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-md">
              <CardHeader className="flex-row items-center gap-3 space-y-0">
                <AlertTriangle className="w-6 h-6 text-accent" />
                <CardTitle className="font-headline text-2xl text-primary">
                  Common Misunderstanding
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-foreground/90 leading-relaxed">
                  {term.misunderstanding}
                </p>
              </CardContent>
            </Card>

            {relatedTermObjects.length > 0 && (
              <Card className="shadow-md">
                <CardHeader className="flex-row items-center gap-3 space-y-0">
                  <Link2 className="w-6 h-6 text-accent" />
                  <CardTitle className="font-headline text-2xl text-primary">
                    Related Terms
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {relatedTermObjects.map(
                      (related) =>
                        related && (
                          <Button asChild variant="outline" key={related.id}>
                            <Link href={`/term/${related.id}`}>
                              {related.term}
                            </Link>
                          </Button>
                        )
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
