import Image from 'next/image';
import Link from 'next/link';

import { type Product } from '@/lib/products';
import { placeHolderImages } from '@/lib/placeholder-images';
import { formatPrice } from '@/lib/utils';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { AspectRatio } from './ui/aspect-ratio';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const primaryImage = placeHolderImages.find((img) => img.id === product.imageIds[0]);

  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 ease-in-out transform border-0 shadow-lg hover:shadow-2xl hover:-translate-y-1">
      <Link href={`/products/${product.id}`} className="flex flex-col h-full">
        <CardHeader className="p-0">
          <AspectRatio ratio={1 / 1}>
            <Image
              src={primaryImage?.imageUrl || 'https://picsum.photos/seed/placeholder/800/800'}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              data-ai-hint={primaryImage?.imageHint || 'product photo'}
            />
          </AspectRatio>
        </CardHeader>
        <CardContent className="p-4">
          <CardTitle className="text-lg font-semibold leading-tight tracking-tight truncate hover:text-primary">
            {product.name}
          </CardTitle>
          <p className="mt-1 text-sm text-muted-foreground">{product.brand}</p>
        </CardContent>
        <CardFooter className="flex items-center justify-between p-4 pt-0 mt-auto">
          <p className="text-lg font-bold text-foreground">
            {formatPrice(product.price)}
          </p>
          <Button variant="outline" size="sm">
            View Details
          </Button>
        </CardFooter>
      </Link>
    </Card>
  );
}
