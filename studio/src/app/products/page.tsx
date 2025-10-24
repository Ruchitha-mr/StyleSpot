import { getProducts } from '@/lib/products';
import ProductCard from '@/components/product-card';
import MainLayout from '@/components/main-layout';

interface ProductsPageProps {
  searchParams: {
    category?: string;
    brand?: string;
    minPrice?: string;
    maxPrice?: string;
    q?: string;
  };
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const allProducts = await getProducts();

  const filteredProducts = allProducts.filter((product) => {
    return (
      (!searchParams.category || product.category === searchParams.category) &&
      (!searchParams.brand || searchParams.brand === 'all' || product.brand === searchParams.brand) &&
      (!searchParams.minPrice || product.price >= parseFloat(searchParams.minPrice)) &&
      (!searchParams.maxPrice || product.price <= parseFloat(searchParams.maxPrice)) &&
      (!searchParams.q || product.name.toLowerCase().includes(searchParams.q.toLowerCase()))
    );
  });
  
  const title = searchParams.category 
    ? `${searchParams.category.charAt(0).toUpperCase() + searchParams.category.slice(1)}'s Collection`
    : 'StyleSpot';
  const description = searchParams.category
    ? `Browse the latest in our ${searchParams.category} collection.`
    : 'Discover our full range of fashion items.';

  return (
    <MainLayout>
      <div className="container px-4 py-8 mx-auto md:px-6">
        <div className="flex flex-col items-center mb-8 text-center">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
              {title}
            </h1>
            <p className="max-w-md mt-3 text-muted-foreground md:text-xl">
              {description}
            </p>
        </div>
        <div className="flex justify-end items-center mb-6">
          <span className="text-sm text-muted-foreground">{filteredProducts.length} products</span>
        </div>
        <main>
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center bg-gray-100 rounded-lg dark:bg-gray-800/50 p-12">
              <h3 className="text-2xl font-semibold">No Products Found</h3>
              <p className="mt-2 text-muted-foreground">
                Try adjusting your filters to find what you&apos;re looking for.
              </p>
            </div>
          )}
        </main>
      </div>
    </MainLayout>
  );
}
