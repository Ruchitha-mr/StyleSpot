import Link from 'next/link';
import { Github, Twitter, Instagram } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';

export default function Footer() {
  return (
    <footer className="border-t bg-card text-card-foreground">
      <div className="container grid grid-cols-1 gap-8 px-4 py-12 mx-auto md:grid-cols-4 md:px-6">
        <div className="flex flex-col space-y-4">
          <Link href="/" className="text-2xl font-bold font-headline">
            StyleSpot
          </Link>
          <p className="text-sm text-muted-foreground">
            Your one-stop fashion destination.
          </p>
          <div className="flex space-x-4">
            <Link href="#" className="text-muted-foreground hover:text-foreground">
              <Twitter className="w-5 h-5" />
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground">
              <Instagram className="w-5 h-5" />
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground">
              <Github className="w-5 h-5" />
            </Link>
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="font-semibold">Shop</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/products?category=women" className="text-muted-foreground hover:text-foreground">Women</Link>
            </li>
            <li>
              <Link href="/products?category=men" className="text-muted-foreground hover:text-foreground">Men</Link>
            </li>
            <li>
              <Link href="/products?category=kids" className="text-muted-foreground hover:text-foreground">Kids</Link>
            </li>
            <li>
              <Link href="/products?category=accessories" className="text-muted-foreground hover:text-foreground">Accessories</Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <h4 className="font-semibold">Support</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="#" className="text-muted-foreground hover:text-foreground">Contact Us</Link>
            </li>
            <li>
              <Link href="#" className="text-muted-foreground hover:text-foreground">FAQs</Link>
            </li>
            <li>
              <Link href="#" className="text-muted-foreground hover:text-foreground">Shipping & Returns</Link>
            </li>
            <li>
              <Link href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</Link>
            </li>
          </ul>
        </div>
        
        <div className="space-y-4">
            <h4 className="font-semibold">Stay in the loop</h4>
            <p className="text-sm text-muted-foreground">
                Subscribe to our newsletter for the latest trends and offers.
            </p>
            <form className="flex space-x-2">
                <Input type="email" placeholder="Enter your email" className="flex-1"/>
                <Button type="submit" variant="secondary">Subscribe</Button>
            </form>
        </div>
      </div>
      <div className="py-6 border-t">
        <div className="container flex items-center justify-center px-4 md:px-6">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} StyleSpot. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
