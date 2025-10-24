import { placeHolderImages } from './placeholder-images';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  brand: string;
  category: string;
  imageIds: string[];
}

export interface Category {
  name: string;
  slug: string;
}

const products: Product[] = [
  { id: 'prod_1', name: 'Classic White T-Shirt', description: 'A timeless wardrobe staple, made from 100% premium cotton for ultimate comfort and durability.', price: 25.00, brand: 'Urban Basics', category: 'men', imageIds: ['product-1-a', 'product-1-b'] },
  { id: 'prod_2', name: 'Dark Wash Denim Jeans', description: 'Perfectly fitted dark wash jeans that can be dressed up or down for any occasion.', price: 79.99, brand: 'Denim Co.', category: 'women', imageIds: ['product-2-a', 'product-2-b'] },
  { id: 'prod_3', name: 'Black Leather Jacket', description: 'A classic biker-style leather jacket made from genuine sheepskin leather.', price: 250.00, brand: 'Rebel Wear', category: 'men', imageIds: ['product-3-a', 'product-3-b'] },
  { id: 'prod_4', name: 'Blue Floral Summer Dress', description: 'A light and airy floral dress, perfect for sunny days and garden parties.', price: 65.50, brand: 'Summer Bloom', category: 'women', imageIds: ['product-4-a', 'product-4-b'] },
  { id: 'prod_5', name: 'Minimalist White Sneakers', description: 'Clean and simple white sneakers that pair with everything. Made with sustainable materials.', price: 120.00, brand: 'Eco-Steps', category: 'women', imageIds: ['product-5-a', 'product-5-b'] },
  { id: 'prod_6', name: 'Cozy Gray Hoodie', description: 'An ultra-soft fleece hoodie for a relaxed and comfortable fit.', price: 55.00, brand: 'Comfy Zone', category: 'kids', imageIds: ['product-6-a', 'product-6-b'] },
  { id: 'prod_7', name: 'Black Tailored Trousers', description: 'Elegant tailored trousers for a sharp, professional look.', price: 90.00, brand: 'Office Chic', category: 'women', imageIds: ['product-7-a', 'product-7-b'] },
  { id: 'prod_8', name: 'Striped Long-Sleeve Shirt', description: 'A classic Breton-striped shirt made from soft, breathable cotton.', price: 45.00, brand: 'Nautical Co.', category: 'men', imageIds: ['product-8-a', 'product-8-b'] },
  { id: 'prod_9', name: 'Beige Trench Coat', description: 'A timeless double-breasted trench coat to keep you stylish in any weather.', price: 180.00, brand: 'London Fog', category: 'women', imageIds: ['product-9-a', 'product-9-b'] },
  { id: 'prod_10', name: 'Plaid Wool Scarf', description: 'A warm and stylish wool scarf in a classic plaid pattern.', price: 35.00, brand: 'Highlander', category: 'accessories', imageIds: ['product-10-a', 'product-10-b'] },
  { id: 'prod_11', name: 'Aviator Sunglasses', description: 'Classic aviator sunglasses with polarized lenses for 100% UV protection.', price: 150.00, brand: 'Sunnies', category: 'accessories', imageIds: ['product-11-a', 'product-11-b'] },
  { id: 'prod_12', name: 'Brown Leather Belt', description: 'A versatile and durable brown leather belt with a classic silver buckle.', price: 40.00, brand: 'Strap It', category: 'men', imageIds: ['product-12-a', 'product-12-b'] }
];


export const categories: Category[] = [
    { name: 'Men', slug: 'men' },
    { name: 'Women', slug: 'women' },
    { name: 'Kids', slug: 'kids' },
    { name: 'Accessories', slug: 'accessories' },
];

export const brands: string[] = Array.from(new Set(products.map(p => p.brand)));

export async function getProducts(): Promise<Product[]> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 50));
    return products;
}

export async function getProductById(id: string): Promise<Product | undefined> {
    await new Promise(resolve => setTimeout(resolve, 50));
    return products.find(p => p.id === id);
}

export async function getProductsByIds(ids: string[]): Promise<Product[]> {
    await new Promise(resolve => setTimeout(resolve, 50));
    return products.filter(p => ids.includes(p.id));
}
