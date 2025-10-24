import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowRight, Check, Shield } from 'lucide-react';

import { getProductById, getProducts } from '@/lib/products';
import { placeHolderImages } from '@/lib/placeholder-images';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import ProductCard from '@/components/product-card';
import MainLayout from '@/components/main-layout';
import AddToCartButton from './add-to-cart-button';

interface ProductPageProps {
  params: {
    id: string;
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProductById(params.id);

  if (!product) {
    notFound();
  }

  const allProducts = await getProducts();
  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const productImages = product.imageIds.map(id => 
    placeHolderImages.find(img => img.id === id)
  ).filter(Boolean);

  return (
    <MainLayout>
      <div className="container px-4 py-8 mx-auto md:px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:gap-16">
          <div className="sticky self-start top-24">
            <Carousel>
              <CarouselContent>
                {productImages.map((image, index) => (
                  <CarouselItem key={index}>
                    <div className="overflow-hidden bg-gray-100 rounded-lg aspect-square dark:bg-gray-800">
                      {image && (
                         <Image
                          src={image.imageUrl}
                          alt={`${product.name} image ${index + 1}`}
                          width={800}
                          height={800}
                          className="object-cover w-full h-full"
                          data-ai-hint={image.imageHint}
                        />
                      )}
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="absolute left-4" />
              <CarouselNext className="absolute right-4" />
            </Carousel>
          </div>
          
          <div className="flex flex-col">
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl font-headline">{product.name}</h1>
            <p className="mt-2 text-lg text-muted-foreground">{product.brand}</p>
            <p className="mt-4 text-3xl font-bold">{formatPrice(product.price)}</p>

            <div className="mt-6">
              <AddToCartButton product={product} />
            </div>

            <div className="mt-8 prose prose-sm text-muted-foreground max-w-none">
              <p>{product.description}</p>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-green-500" />
                <span className="text-sm text-muted-foreground">In stock and ready to ship</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-500" />
                <span className="text-sm text-muted-foreground">30-Day Return Guarantee</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 md:mt-24">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold md:text-3xl font-headline">You Might Also Like</h2>
              <Button variant="outline" asChild>
                <a href={`/products?category=${product.category}`}>
                  View All <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
