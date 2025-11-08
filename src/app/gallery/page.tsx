
import Image from 'next/image';
import type { Metadata } from 'next';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Explore a collection of moments from Bloomfield Comfort Home. See our residents, activities, and the warm environment we cultivate.',
};

export default function GalleryPage() {
  const galleryImages = PlaceHolderImages.filter(p => p.id.startsWith('gallery-'));

  return (
    <div>
      <section className="bg-secondary py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">Gallery</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-secondary-foreground">
            A glimpse into the life and community at Bloomfield Comfort Home.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((photo) => (
              <div key={photo.id} className="group relative aspect-square overflow-hidden rounded-lg shadow-lg">
                <Image
                  src={photo.imageUrl}
                  alt={photo.description}
                  fill
                  className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                  data-ai-hint={photo.imageHint}
                />
                 <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
