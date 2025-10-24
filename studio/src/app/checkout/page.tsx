'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter } from 'next/navigation';

import { useCart } from '@/hooks/use-cart';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import MainLayout from '@/components/main-layout';
import { formatPrice } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  cardNumber: z.string().regex(/^\d{16}$/, { message: 'Invalid card number.' }),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, { message: 'Invalid expiry date (MM/YY).' }),
  cvc: z.string().regex(/^\d{3,4}$/, { message: 'Invalid CVC.' }),
  address: z.string().min(5, { message: 'Address is too short.' }),
  city: z.string().min(2, { message: 'City is too short.' }),
  state: z.string().min(2, { message: 'State is too short.' }),
  zip: z.string().regex(/^\d{5}$/, { message: 'Invalid ZIP code.' }),
});

export default function CheckoutPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { items, totalPrice, clearCart } = useCart();
  const { toast } = useToast();

  useEffect(() => {
    if (!user) {
      router.replace('/login?redirect=/checkout');
    }
    if (items.length === 0) {
        toast({ title: "Your cart is empty", description: "Add items to your cart before checking out.", variant: "destructive" });
        router.replace('/products');
    }
  }, [user, items, router, toast]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: user?.displayName || '',
      cardNumber: '',
      expiry: '',
      cvc: '',
      address: '',
      city: '',
      state: '',
      zip: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: 'Payment Successful!',
      description: 'Your order has been placed. Thank you for shopping!',
    });
    clearCart();
    router.push('/');
  }

  if (!user || items.length === 0) {
    return (
        <MainLayout>
             <div className="container flex items-center justify-center min-h-[80vh]">
                <p>Loading...</p>
             </div>
        </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="container px-4 py-12 mx-auto md:px-6">
        <h1 className="mb-8 text-3xl font-bold text-center md:text-4xl font-headline">Checkout</h1>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
            <Card>
                <CardHeader>
                    <CardTitle>Payment Information</CardTitle>
                    <CardDescription>Enter your payment details below.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField control={form.control} name="name" render={({ field }) => (
                            <FormItem><FormLabel>Name on Card</FormLabel><FormControl><Input placeholder="John Doe" {...field} /></FormControl><FormMessage /></FormItem>
                        )}/>
                        <FormField control={form.control} name="cardNumber" render={({ field }) => (
                            <FormItem><FormLabel>Card Number</FormLabel><FormControl><Input placeholder="•••• •••• •••• ••••" {...field} /></FormControl><FormMessage /></FormItem>
                        )}/>
                        <div className="flex gap-4">
                            <FormField control={form.control} name="expiry" render={({ field }) => (
                                <FormItem className="flex-1"><FormLabel>Expiry (MM/YY)</FormLabel><FormControl><Input placeholder="MM/YY" {...field} /></FormControl><FormMessage /></FormItem>
                            )}/>
                            <FormField control={form.control} name="cvc" render={({ field }) => (
                                <FormItem className="flex-1"><FormLabel>CVC</FormLabel><FormControl><Input placeholder="123" {...field} /></FormControl><FormMessage /></FormItem>
                            )}/>
                        </div>
                        <FormField control={form.control} name="address" render={({ field }) => (
                            <FormItem><FormLabel>Address</FormLabel><FormControl><Input placeholder="123 Main St" {...field} /></FormControl><FormMessage /></FormItem>
                        )}/>
                         <div className="flex gap-4">
                            <FormField control={form.control} name="city" render={({ field }) => (
                                <FormItem className="flex-1"><FormLabel>City</FormLabel><FormControl><Input placeholder="Anytown" {...field} /></FormControl><FormMessage /></FormItem>
                            )}/>
                             <FormField control={form.control} name="state" render={({ field }) => (
                                <FormItem className="w-24"><FormLabel>State</FormLabel><FormControl><Input placeholder="CA" {...field} /></FormControl><FormMessage /></FormItem>
                            )}/>
                            <FormField control={form.control} name="zip" render={({ field }) => (
                                <FormItem className="w-32"><FormLabel>ZIP</FormLabel><FormControl><Input placeholder="12345" {...field} /></FormControl><FormMessage /></FormItem>
                            )}/>
                        </div>
                        <Button type="submit" className="w-full" size="lg">
                            Pay {formatPrice(totalPrice)}
                        </Button>
                    </form>
                    </Form>
                </CardContent>
            </Card>
            </div>
            <div>
            <Card>
                <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {items.map(item => (
                        <div key={item.id} className="flex justify-between items-center">
                            <div>
                                <p className="font-medium">{item.name}</p>
                                <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                            </div>
                            <p>{formatPrice(item.price * item.quantity)}</p>
                        </div>
                    ))}
                    <div className="flex justify-between pt-4 font-bold border-t">
                        <span>Total</span>
                        <span>{formatPrice(totalPrice)}</span>
                    </div>
                </CardContent>
            </Card>
            </div>
        </div>
      </div>
    </MainLayout>
  );
}
