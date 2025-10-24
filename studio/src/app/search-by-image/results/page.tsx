import { Suspense } from 'react';
import { getProductsByIds } from '@/lib/products';
import ProductCard from '@/components/product-card';
import MainLayout from '@/components/main-layout';
import { Skeleton } from '@/components/ui/skeleton';

interface SearchResultsProps {
    searchParams: {
        ids?: string;
    }
}

async function Results({ ids }: { ids: string[] }) {
    const products = await getProductsByIds(ids);

    if (products.length === 0) {
        return (
            <div className="text-center">
                <h2 className="text-2xl font-semibold">No Matches Found</h2>
                <p className="mt-2 text-muted-foreground">
                    We couldn&apos;t find any products matching your image.
                </p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    )
}

function LoadingSkeleton() {
    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="space-y-4">
                    <Skeleton className="h-[300px] w-full" />
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                </div>
            ))}
        </div>
    )
}

export default function SearchResultsPage({ searchParams }: SearchResultsProps) {
    const ids = searchParams.ids ? searchParams.ids.split(',') : [];

    return (
        <MainLayout>
            <div className="container px-4 py-12 mx-auto md:px-6">
                <h1 className="mb-8 text-3xl font-bold text-center md:text-4xl font-headline">
                    Here&apos;s what we found
                </h1>
                <Suspense fallback={<LoadingSkeleton />}>
                    <Results ids={ids} />
                </Suspense>
            </div>
        </MainLayout>
    )
}
