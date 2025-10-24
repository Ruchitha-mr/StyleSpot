'use client';

import Link from 'next/link';
import {
  Heart,
  Image as ImageIcon,
  LogOut,
  Menu,
  ShoppingBag,
  User,
  X,
  Search
} from 'lucide-react';
import { useState } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';

import { useAuth } from '@/context/auth-context';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Input } from './ui/input';
import { ThemeToggle } from './theme-toggle';
import ProductFilters from './product-filters';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'All Products' },
  { href: '/products?category=women', label: 'Women' },
  { href: '/products?category=men', label: 'Men' },
  { href: '/products?category=kids', label: 'Kids' },
];

export default function Header() {
  const { user, loading, logout } = useAuth();
  const { items } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [query, setQuery] = useState(searchParams.get('q') || '');

  const cartItemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newParams = new URLSearchParams(searchParams.toString());
    if (query.trim() === '') {
      newParams.delete('q');
    } else {
      newParams.set('q', query);
    }
    router.push(`/products?${newParams.toString()}`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex items-center h-16 max-w-screen-2xl">
        <div className="flex items-center mr-auto">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="mr-4 md:hidden">
                <Menu className="w-6 h-6" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full max-w-xs sm:max-w-sm">
              <nav className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b">
                   <Link href="/" className="text-xl font-bold" onClick={() => setIsMobileMenuOpen(false)}>
                    StyleSpot
                  </Link>
                  <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
                    <X className="w-6 h-6" />
                    <span className="sr-only">Close Menu</span>
                  </Button>
                </div>
                <div className="flex-1 p-4 space-y-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block text-lg font-medium text-foreground hover:text-primary"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                  {pathname === '/products' && (
                    <div className="pt-4 border-t">
                      <ProductFilters />
                    </div>
                  )}
                </div>
              </nav>
            </SheetContent>
          </Sheet>

          <Link href="/" className="hidden mr-6 text-2xl font-bold md:block font-headline">
            StyleSpot
          </Link>

          <nav className="items-center hidden space-x-6 text-sm font-medium md:flex">
            {navLinks.slice(1, 5).map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-primary">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex-1 mx-4 max-w-sm">
          <form onSubmit={handleSearch}>
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search products..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full pl-9"
                />
            </div>
          </form>
        </div>

        <div className="flex items-center justify-end flex-shrink-0 space-x-2 md:space-x-4">
          {pathname === '/products' && (
            <div className="hidden md:block">
              <ProductFilters />
            </div>
          )}
           <Button variant="ghost" size="icon" asChild>
            <Link href="/search-by-image">
              <ImageIcon className="w-5 h-5" />
              <span className="sr-only">Search by image</span>
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/cart" aria-label={`Shopping cart with ${cartItemCount} items`}>
              <div className="relative">
                <ShoppingBag className="w-5 h-5" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 flex items-center justify-center w-5 h-5 text-xs font-bold text-white rounded-full bg-primary">
                    {cartItemCount}
                  </span>
                )}
              </div>
            </Link>
          </Button>
          
          <ThemeToggle />

          {!loading &&
            (user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <User className="w-5 h-5" />
                    <span className="sr-only">User menu</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {user.displayName || 'My Account'}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/account">
                      <User className="w-4 h-4 mr-2" />
                      <span>Profile</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                     <Link href="/wishlist">
                       <Heart className="w-4 h-4 mr-2" />
                       <span>Wishlist</span>
                     </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="w-4 h-4 mr-2" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button asChild size="sm">
                <Link href="/login">Login</Link>
              </Button>
            ))}
        </div>
      </div>
    </header>
  );
}
