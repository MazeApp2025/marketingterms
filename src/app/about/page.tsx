import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-headline text-4xl sm:text-5xl font-bold text-primary mb-6">
            About Learn Marketing Terms
          </h1>
          <div className="prose prose-lg max-w-none text-foreground/90 leading-relaxed space-y-6">
            <p>
              Welcome to Learn Marketing Terms, your definitive guide to the
              essential terms, concepts, and jargon in the ever-evolving world of
              marketing. Our mission is to demystify marketing language and make
              it accessible to everyone, from students just starting out to
              seasoned professionals looking for a quick refresher.
            </p>
            <p>
              In an industry filled with acronyms, buzzwords, and complex
              theories, having a clear and reliable resource is crucial.
              Learn Marketing Terms was created to be that resource. We believe
              that a shared understanding of terminology fosters better
              communication, sharper strategies, and ultimately, more effective
              marketing.
            </p>
            <p>
              Our content is meticulously researched and curated by industry
              veterans to ensure accuracy and relevance. Each marketing term is explained
              in simple language, complete with practical examples and context to
              help you understand not just the "what," but the "why" and "how."
            </p>
            <p>
              Thank you for visiting. We hope you find Learn Marketing Terms to be an
              invaluable tool in your marketing journey.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
