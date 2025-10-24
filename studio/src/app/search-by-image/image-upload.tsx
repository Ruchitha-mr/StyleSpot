'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ImageUp, Loader2, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { imageBasedProductSearch } from '@/ai/flows/image-based-product-search';
import Image from 'next/image';

export default function ImageUpload() {
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleSearch = async () => {
    if (!file || !preview) {
        toast({ title: 'No image selected', description: 'Please upload an image to search.', variant: 'destructive'});
        return
    };
    
    setLoading(true);

    try {
      const result = await imageBasedProductSearch({ photoDataUri: preview });
      if (result.productMatches && result.productMatches.length > 0) {
        const query = new URLSearchParams({ ids: result.productMatches.join(',') }).toString();
        router.push(`/search-by-image/results?${query}`);
      } else {
        toast({ title: 'No matches found', description: 'We couldn\'t find any similar items. Try a different image.' });
        setLoading(false);
      }
    } catch (error) {
      console.error('Image search failed:', error);
      toast({ title: 'Search failed', description: 'Something went wrong. Please try again.', variant: 'destructive' });
      setLoading(false);
    }
  };
  
  const clearPreview = () => {
    setPreview(null);
    setFile(null);
    const input = document.getElementById('image-upload-input') as HTMLInputElement;
    if(input) input.value = '';
  }

  return (
    <div className="p-8 border-2 border-dashed rounded-lg bg-card">
      {!preview ? (
        <label htmlFor="image-upload-input" className="flex flex-col items-center justify-center space-y-4 cursor-pointer">
          <ImageUp className="w-12 h-12 text-muted-foreground" />
          <p className="font-semibold">Click to upload or drag and drop</p>
          <p className="text-sm text-muted-foreground">PNG, JPG, or WEBP (max. 5MB)</p>
          <input
            id="image-upload-input"
            type="file"
            className="hidden"
            accept="image/png, image/jpeg, image/webp"
            onChange={handleFileChange}
          />
        </label>
      ) : (
        <div className="space-y-4">
          <div className="relative w-48 h-48 mx-auto">
            <Image src={preview} alt="Image preview" fill className="object-contain rounded-md" />
            <Button
              variant="destructive"
              size="icon"
              className="absolute w-6 h-6 -top-2 -right-2 rounded-full"
              onClick={clearPreview}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex justify-center">
            <Button onClick={handleSearch} disabled={loading} size="lg">
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Searching...
                </>
              ) : (
                'Find Similar Items'
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
