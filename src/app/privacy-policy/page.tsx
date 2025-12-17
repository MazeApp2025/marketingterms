import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-headline text-4xl sm:text-5xl font-bold text-primary mb-6">
            Privacy Policy
          </h1>
          <div className="prose prose-lg max-w-none text-foreground/90 leading-relaxed space-y-4">
            <p>
              This Privacy Policy describes Our policies and procedures on the
              collection, use and disclosure of Your information when You use the
              Service and tells You about Your privacy rights and how the law
              protects You.
            </p>
            <p>
              We use Your Personal data to provide and improve the Service. By
              using the Service, You agree to the collection and use of
              information in accordance with this Privacy Policy.
            </p>
            <h2 className="font-headline text-2xl font-semibold text-primary/90 pt-4">
              Collecting and Using Your Personal Data
            </h2>
            <p>
              While using Our Service, We may ask You to provide Us with certain
              personally identifiable information that can be used to contact or
              identify You. Personally identifiable information may include, but
              is not limited to: Email address, First name and last name, Usage
              Data.
            </p>
            <h2 className="font-headline text-2xl font-semibold text-primary/90 pt-4">
              Use of Your Personal Data
            </h2>
            <p>The Company may use Personal Data for the following purposes:</p>
            <ul>
              <li>To provide and maintain our Service.</li>
              <li>To manage Your Account.</li>
              <li>To contact You.</li>
              <li>To provide You with news, special offers and general information.</li>
            </ul>
             <h2 className="font-headline text-2xl font-semibold text-primary/90 pt-4">
              Changes to this Privacy Policy
            </h2>
             <p>We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
