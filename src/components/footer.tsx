import Link from 'next/link';

export function Footer() {
  return (
    <footer className="py-8 text-center text-sm text-muted-foreground border-t">
      <div className="container">
        <div className="flex justify-center gap-x-6 gap-y-4 flex-wrap mb-4">
          <Link href="/about" className="hover:text-primary transition-colors">
            About
          </Link>
          <Link href="/privacy-policy" className="hover:text-primary transition-colors">
            Privacy Policy
          </Link>
          <Link href="/disclaimer" className="hover:text-primary transition-colors">
            Disclaimer
          </Link>
          <Link
            href="/terms-and-conditions"
            className="hover:text-primary transition-colors"
          >
            Terms & Conditions
          </Link>
        </div>
        <p>
          &copy; {new Date().getFullYear()} Learn Marketing Terms. All Rights
          Reserved.
        </p>
      </div>
    </footer>
  );
}
