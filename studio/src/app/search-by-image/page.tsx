import MainLayout from '@/components/main-layout';
import ImageUpload from './image-upload';

export default function SearchByImagePage() {
  return (
    <MainLayout>
      <div className="container px-4 py-12 mx-auto text-center md:px-6">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          Find Your Style with a Snap
        </h1>
        <p className="max-w-xl mx-auto mt-4 text-lg text-muted-foreground">
          Upload a photo of an outfit you love, and our AI will find similar items in our store.
        </p>
        <div className="max-w-2xl mx-auto mt-8">
            <ImageUpload />
        </div>
      </div>
    </MainLayout>
  );
}
