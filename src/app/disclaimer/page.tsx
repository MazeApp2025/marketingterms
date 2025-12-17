import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export default function DisclaimerPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-headline text-4xl sm:text-5xl font-bold text-primary mb-6">
            Disclaimer
          </h1>
          <div className="prose prose-lg max-w-none text-foreground/90 leading-relaxed space-y-4">
            <p>
              The information provided by Learn Marketing Terms ("we," "us," or "our")
              on this website is for general informational purposes only. All
              information on the site is provided in good faith, however we make
              no representation or warranty of any kind, express or implied,
              regarding the accuracy, adequacy, validity, reliability,
              availability, or completeness of any information on the site.
            </p>
            <p>
              UNDER NO CIRCUMSTANCE SHALL WE HAVE ANY LIABILITY TO YOU FOR ANY
              LOSS OR DAMAGE OF ANY KIND INCURRED AS A RESULT OF THE USE OF THE
              SITE OR RELIANCE ON ANY INFORMATION PROVIDED ON THE SITE. YOUR USE
              OF THE SITE AND YOUR RELIANCE ON ANY INFORMATION ON THE SITE IS
              SOLELY AT YOUR OWN RISK.
            </p>
            <h2 className="font-headline text-2xl font-semibold text-primary/90 pt-4">External Links Disclaimer</h2>
            <p>
              The site may contain (or you may be sent through the site) links to
              other websites or content belonging to or originating from third
              parties or links to websites and features in banners or other
              advertising. Such external links are not investigated, monitored,
              or checked for accuracy, adequacy, validity, reliability,
              availability, or completeness by us.
            </p>
             <h2 className="font-headline text-2xl font-semibold text-primary/90 pt-4">Professional Disclaimer</h2>
            <p>
             The marketing information is provided for general informational and educational purposes only and is not a substitute for professional advice. Accordingly, before taking any actions based upon such information, we encourage you to consult with the appropriate professionals. We do not provide any kind of marketing advice. THE USE OR RELIANCE OF ANY INFORMATION CONTAINED ON THIS SITE IS SOLELY AT YOUR OWN RISK.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
