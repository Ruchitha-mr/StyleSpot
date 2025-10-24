import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { getProducts } from '@/lib/products';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/product-card';
import { placeHolderImages } from '@/lib/placeholder-images';
import MainLayout from '@/components/main-layout';

export default async function Home() {
  const allProducts = await getProducts();
  const featuredProducts = allProducts.slice(0, 4);

  const heroImage = placeHolderImages.find((img) => img.id === 'hero-1');
  const ctaImage = placeHolderImages.find((img) => img.id === 'cta-banner-1');

  return (
    <MainLayout>
      <div className="flex flex-col">
        <main className="flex-1">
          <section className="relative w-full h-[50vh] md:h-[75vh] flex items-center justify-center text-center bg-gray-200 dark:bg-gray-800">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                priority
                data-ai-hint={heroImage.imageHint}
              />
            )}
            <div className="relative z-10 p-4 bg-black bg-opacity-50 rounded-lg">
              <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-6xl font-headline">
                New Season, New Style
              </h1>
              <p className="max-w-2xl mx-auto mt-4 text-lg text-gray-200">
                Discover the latest trends and refresh your wardrobe with our stunning new collection.
              </p>
              <Button asChild size="lg" className="mt-8">
                <Link href="/products">
                  Shop Now <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </section>

          <section className="py-12 md:py-24">
            <div className="container px-4 mx-auto md:px-6">
              <div className="flex flex-col items-center mb-12 text-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                  Featured Products
                </h2>
                <p className="max-w-md mt-3 text-muted-foreground md:text-xl">
                  Handpicked selections just for you.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 md:gap-8">
                {featuredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              <div className="mt-12 text-center">
                <Button asChild variant="outline">
                  <Link href="/products">
                    View All Products <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </section>

          <section className="container px-4 mx-auto mb-12 md:px-6 md:mb-24">
            <div className="relative overflow-hidden rounded-lg shadow-xl">
              {ctaImage && (
                <Image
                  src={ctaImage.imageUrl}
                  alt={ctaImage.description}
                  width={1200}
                  height={400}
                  className="object-cover w-full h-auto max-h-[400px]"
                  data-ai-hint={ctaImage.imageHint}
                />
              )}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-black bg-opacity-60">
                <h3 className="text-3xl font-bold text-white md:text-4xl font-headline">
                  Find Your Perfect Look
                </h3>
                <p className="max-w-xl mt-4 text-gray-200">
                  Can&apos;t find what you&apos;re looking for? Let our AI help you discover similar styles.
                </p>
                <Button asChild variant="secondary" size="lg" className="mt-6">
                  <Link href="/search-by-image">
                    Search with Image
                  </Link>
                </Button>
              </div>
            </div>
          </section>
        </main>
      </div>
    </MainLayout>
  );
}
