import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import UserNav from './user-nav';
import { Button } from '../ui/button';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-7xl items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <ShoppingBag className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-lg sm:inline-block">
            Recommendo
          </span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          {/* Add more nav links here if needed */}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <UserNav />
        </div>
      </div>
    </header>
  );
};

export default Header;
