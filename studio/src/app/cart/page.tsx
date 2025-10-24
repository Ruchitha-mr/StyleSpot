'use client';

import Link from 'next/link';
import { ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/hooks/use-cart';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import CartItem from '@/components/cart-item';
import MainLayout from '@/components/main-layout';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const { items, totalPrice, totalItems, clearCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();

  const handleCheckout = () => {
    if (user) {
      router.push('/checkout');
    } else {
      router.push('/login?redirect=/checkout');
    }
  };


  return (
    <MainLayout>
      <div className="container px-4 py-8 mx-auto md:px-6">
        <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold md:text-4xl font-headline">Your Shopping Cart</h1>
            {items.length > 0 && (
                <Button variant="outline" size="sm" onClick={clearCart}>
                    <X className="w-4 h-4 mr-2" />
                    Clear Cart
                </Button>
            )}
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center border-2 border-dashed rounded-lg bg-card">
            <ShoppingBag className="w-16 h-16 mb-4 text-muted-foreground" />
            <h2 className="text-2xl font-semibold">Your cart is empty</h2>
            <p className="mt-2 text-muted-foreground">Looks like you haven&apos;t added anything to your cart yet.</p>
            <Button asChild className="mt-6">
              <Link href="/products">Start Shopping</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
                <Card>
                    <CardContent className="p-0">
                        <div className="divide-y">
                            {items.map((item) => (
                                <CartItem key={item.id} item={item} />
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
            
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal ({totalItems} items)</span>
                    <span>{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-semibold text-green-600">FREE</span>
                  </div>
                  <div className="flex justify-between pt-4 font-bold border-t">
                    <span>Total</span>
                    <span>{formatPrice(totalPrice)}</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" size="lg" onClick={handleCheckout}>Proceed to Checkout</Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
