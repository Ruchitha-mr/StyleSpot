'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, X } from 'lucide-react';
import { type CartItem, useCart } from '@/hooks/use-cart';
import { formatPrice } from '@/lib/utils';
import { placeHolderImages } from '@/lib/placeholder-images';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface CartItemProps {
  item: CartItem;
}

export default function CartItemComponent({ item }: CartItemProps) {
  const { updateItemQuantity, removeItem } = useCart();
  const primaryImage = placeHolderImages.find((img) => img.id === item.imageIds[0]);

  const handleQuantityChange = (newQuantity: number) => {
    updateItemQuantity(item.id, Math.max(0, newQuantity));
  };

  return (
    <div className="flex items-center p-4">
        <div className="relative w-24 h-24 mr-4 overflow-hidden rounded-md bg-gray-100 dark:bg-gray-800">
            {primaryImage && (
                <Image
                src={primaryImage.imageUrl}
                alt={item.name}
                fill
                className="object-cover"
                sizes="100px"
                />
            )}
        </div>
        <div className="flex-1">
            <Link href={`/products/${item.id}`} className="font-semibold hover:text-primary">{item.name}</Link>
            <p className="text-sm text-muted-foreground">{item.brand}</p>
            <p className="mt-2 font-semibold">{formatPrice(item.price)}</p>
        </div>
        <div className="flex flex-col items-end">
            <div className="flex items-center space-x-2">
                <Button variant="outline" size="icon" className="w-8 h-8" onClick={() => handleQuantityChange(item.quantity - 1)}>
                    <Minus className="w-4 h-4" />
                </Button>
                <Input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => handleQuantityChange(parseInt(e.target.value))}
                    className="w-16 h-8 text-center"
                    min="1"
                />
                <Button variant="outline" size="icon" className="w-8 h-8" onClick={() => handleQuantityChange(item.quantity + 1)}>
                    <Plus className="w-4 h-4" />
                </Button>
            </div>
            <p className="mt-2 font-bold">{formatPrice(item.price * item.quantity)}</p>
            <Button variant="ghost" size="icon" className="mt-2 text-muted-foreground hover:text-destructive" onClick={() => removeItem(item.id)}>
                <X className="w-5 h-5" />
            </Button>
        </div>
    </div>
  );
}
