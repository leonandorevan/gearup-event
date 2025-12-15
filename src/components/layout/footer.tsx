import Link from 'next/link';
import { Sprout } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t bg-secondary">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Sprout className="h-6 w-6 text-primary" />
            <span className="font-headline font-bold text-lg">GearUp Events</span>
          </div>
          <nav className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm font-medium">
            <Link href="/catalog" className="text-foreground/60 hover:text-foreground/80">
              Catalog
            </Link>
            <Link href="/admin" className="text-foreground/60 hover:text-foreground/80">
              Admin
            </Link>
            <Link href="#" className="text-foreground/60 hover:text-foreground/80">
              Terms of Service
            </Link>
            <Link href="#" className="text-foreground/60 hover:text-foreground/80">
              Privacy Policy
            </Link>
          </nav>
        </div>
        <div className="mt-8 text-center text-sm text-foreground/60">
          <p>&copy; {new Date().getFullYear()} GearUp Events. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
