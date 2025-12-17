import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export default function TermsAndConditionsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-headline text-4xl sm:text-5xl font-bold text-primary mb-6">
            Terms and Conditions
          </h1>
          <div className="prose prose-lg max-w-none text-foreground/90 leading-relaxed space-y-4">
            <p>
              Welcome to Learn Marketing Terms! These terms and conditions outline the
              rules and regulations for the use of our website.
            </p>
            <p>
              By accessing this website we assume you accept these terms and
              conditions. Do not continue to use Learn Marketing Terms if you do not
              agree to take all of the terms and conditions stated on this
              page.
            </p>
            <h2 className="font-headline text-2xl font-semibold text-primary/90 pt-4">Intellectual Property Rights</h2>
            <p>
              Unless otherwise stated, we and/or our licensors own the
              intellectual property rights for all material on Learn Marketing Terms.
              All intellectual property rights are reserved. You may access this
              from Learn Marketing Terms for your own personal use subjected to
              restrictions set in these terms and conditions.
            </p>
            <p>You must not:</p>
            <ul>
              <li>Republish material from Learn Marketing Terms</li>
              <li>Sell, rent or sub-license material from Learn Marketing Terms</li>
              <li>Reproduce, duplicate or copy material from Learn Marketing Terms</li>
              <li>Redistribute content from Learn Marketing Terms</li>
            </ul>
             <h2 className="font-headline text-2xl font-semibold text-primary/90 pt-4">Limitation of Liability</h2>
            <p>
              In no event shall Learn Marketing Terms, nor any of its officers, directors and employees, be held liable for anything arising out of or in any way connected with your use of this Website whether such liability is under contract. Learn Marketing Terms, including its officers, directors and employees shall not be held liable for any indirect, consequential or special liability arising out of or in any way related to your use of this Website.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
