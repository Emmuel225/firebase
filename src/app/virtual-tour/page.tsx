
import Image from "next/image";
import type { Metadata } from 'next';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { virtualTourImages } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export const metadata: Metadata = {
  title: 'Virtual Tour',
  description: 'Take a virtual tour of Obioma Care. Explore our beautiful lobby, private rooms, dining hall, and peaceful gardens from the comfort of your home.',
};

export default function VirtualTourPage() {
  return (
    <div>
      <section className="bg-secondary py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">Virtual Tour</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-secondary-foreground">
            Explore our welcoming spaces and beautiful amenities from wherever you are.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Carousel
            opts={{
              loop: true,
            }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {virtualTourImages.map((tourImage, index) => {
                const imageData = PlaceHolderImages.find(p => p.id === tourImage.id);
                if (!imageData) return null;
                return (
                  <CarouselItem key={index}>
                    <Card className="overflow-hidden">
                      <CardContent className="flex flex-col aspect-video items-center justify-center p-0">
                         <div className="relative w-full h-full">
                           <Image
                            src={imageData.imageUrl}
                            alt={imageData.description}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            data-ai-hint={imageData.imageHint}
                          />
                         </div>
                         <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/60 to-transparent backdrop-blur-sm">
                            <h3 className="text-xl md:text-2xl font-bold text-white font-headline">{tourImage.title}</h3>
                         </div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                )
              })}
            </CarouselContent>
            <CarouselPrevious className="ml-16" />
            <CarouselNext className="mr-16" />
          </Carousel>
        </div>
      </section>
    </div>
  );
}
