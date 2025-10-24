'use client';

import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import { type Product } from '@/lib/products';

interface AddToCartButtonProps {
    product: Product;
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
    const { addItem } = useCart();
    
    return (
        <Button size="lg" onClick={() => addItem(product)}>
            <ShoppingCart className="w-5 h-5 mr-2" />
            Add to Cart
        </Button>
    )
}
