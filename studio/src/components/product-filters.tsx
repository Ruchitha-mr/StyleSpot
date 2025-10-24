'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useState } from 'react';
import { Filter } from 'lucide-react';

import { brands } from '@/lib/products';
import { Button } from './ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Slider } from './ui/slider';
import { formatPrice } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

export default function ProductFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [brand, setBrand] = useState(searchParams.get('brand') || 'all');
  const [priceRange, setPriceRange] = useState([
    Number(searchParams.get('minPrice')) || 0,
    Number(searchParams.get('maxPrice')) || 500,
  ]);

  const createQueryString = useCallback(
    (params: Record<string, string | number | undefined>) => {
      const newSearchParams = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(params)) {
        if (value === 'all' || value === undefined || value === '') {
          newSearchParams.delete(key);
        } else {
          newSearchParams.set(key, String(value));
        }
      }
      return newSearchParams.toString();
    },
    [searchParams]
  );
  
  const applyFilters = (key: string, value: any) => {
    const newParams: { [key: string]: any } = {
        brand: key === 'brand' ? value : brand,
        minPrice: key === 'priceRange' ? value[0] : priceRange[0],
        maxPrice: key === 'priceRange' ? (value[1] === 500 ? undefined : value[1]) : (priceRange[1] === 500 ? undefined : priceRange[1]),
    }
    router.push(`/products?${createQueryString(newParams)}`);
  }

  const handleBrandChange = (value: string) => {
    setBrand(value);
    applyFilters('brand', value);
  }

  const handlePriceChange = (value: number[]) => {
    setPriceRange(value);
  }
  
  const handlePriceCommit = (value: number[]) => {
    applyFilters('priceRange', value);
  }


  const clearFilters = () => {
    const newParams = new URLSearchParams(searchParams.toString());
    newParams.delete('brand');
    newParams.delete('minPrice');
    newParams.delete('maxPrice');
    router.push(`/products?${newParams.toString()}`);
  };

  const activeFilterCount = [
    (searchParams.get('brand') && searchParams.get('brand') !== 'all') ? 1 : 0,
    searchParams.get('minPrice') ? 1 : 0,
    searchParams.get('maxPrice') ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          <Filter className="w-4 h-4 mr-2" />
          Filters
          {activeFilterCount > 0 && <span className="ml-2 bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5 rounded-full">{activeFilterCount}</span>}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-64 p-4" align="start">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Brand</DropdownMenuLabel>
          <Select value={brand} onValueChange={handleBrandChange}>
            <SelectTrigger id="brand">
              <SelectValue placeholder="Select a brand" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Brands</SelectItem>
              {brands.map((b) => (
                <SelectItem key={b} value={b}>
                  {b}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </DropdownMenuGroup>
        
        <DropdownMenuSeparator />
        
        <DropdownMenuGroup>
          <DropdownMenuLabel>Price Range</DropdownMenuLabel>
          <div className="px-1">
            <Slider
              min={0}
              max={500}
              step={10}
              value={priceRange}
              onValueChange={handlePriceChange}
              onValueCommit={handlePriceCommit}
            />
            <div className="flex justify-between mt-2 text-sm text-muted-foreground">
              <span>{formatPrice(priceRange[0])}</span>
              <span>{formatPrice(priceRange[1])}{priceRange[1] === 500 ? '+' : ''}</span>
            </div>
          </div>
        </DropdownMenuGroup>
        
        <DropdownMenuSeparator />

        <Button variant="ghost" onClick={clearFilters} className="w-full">
            Clear Filters
        </Button>

      </DropdownMenuContent>
    </DropdownMenu>
  );
}
