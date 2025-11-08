"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, HeartHandshake, Home as HomeIcon, Users } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { services } from "@/lib/data";

const features = [
  {
    icon: <HomeIcon className="h-10 w-10 text-primary" />,
    title: "A Place to Call Home",
    description: "Our residents enjoy a safe, comfortable, and welcoming environment designed to feel just like home.",
  },
  {
    icon: <HeartHandshake className="h-10 w-10 text-primary" />,
    title: "Compassionate Care",
    description: "Our dedicated team provides personalized, 24/7 care tailored to the individual needs of each resident.",
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: "Vibrant Community",
    description: "Engaging activities and social events foster a strong sense of community and friendship among residents.",
  },
];

const testimonials = [
  {
    name: "The Johnson Family",
    avatar: "J",
    text: "Obioma Care has been a blessing. Mom is thriving, happy, and so well cared for. The staff feel like family to us.",
  },
  {
    name: "Robert P.",
    avatar: "R",
    text: "The peace of mind knowing my father is in such a wonderful, safe, and caring environment is priceless. I can't recommend them enough.",
  },
];

export default function HomePage() {
  const heroImages = PlaceHolderImages.filter(p => p.id.startsWith('gallery-')).slice(0, 5);
  const ctaImage = PlaceHolderImages.find(p => p.id === 'cta-background');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] w-full">
        <Carousel
          opts={{ loop: true }}
          plugins={[
            Autoplay({
              delay: 5000,
              stopOnInteraction: false,
            }),
          ]}
          className="w-full h-full"
        >
          <CarouselContent>
            {heroImages.map((image, index) => (
              <CarouselItem key={image.id}>
                <div className="relative h-full w-full">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover"
                    priority={index === 0}
                    data-ai-hint={image.imageHint}
                  />
                  <div className="absolute inset-0 bg-black/50" />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        
        <div className="absolute inset-0 flex items-center justify-center text-center">
            <div className="relative z-10 max-w-4xl mx-auto px-4 text-white">
              <h1 className="text-4xl md:text-6xl font-bold font-headline leading-tight tracking-wide">
                Compassionate Care, Comfortable Living
              </h1>
              <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
                Welcome to Obioma Care, where we provide a serene and dependable home for your loved ones.
              </p>
              <Button asChild size="lg" className="mt-8">
                <Link href="/contact">Schedule a Visit <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
            </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {features.map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-headline font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 bg-accent/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Our Services</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            We offer a range of services designed to meet the diverse needs of our residents, ensuring their comfort, health, and happiness.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-12 text-left">
            {services.map((service) => {
              const serviceImage = PlaceHolderImages.find(p => p.id === service.imageId);
              return (
              <Card key={service.slug} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                {serviceImage && (
                  <div className="aspect-w-16 aspect-h-9">
                    <Image
                      src={serviceImage.imageUrl}
                      alt={serviceImage.description}
                      width={800}
                      height={600}
                      className="object-cover"
                      data-ai-hint={serviceImage.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="font-headline">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{service.shortDescription}</p>
                  <Button asChild variant="link" className="p-0 h-auto">
                    <Link href={`/services/${service.slug}`}>Learn More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
                </CardContent>
              </Card>
            )})}
          </div>
          <Button asChild size="lg" className="mt-12" variant="outline">
            <Link href="/services">Explore All Services</Link>
          </Button>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">What Families Say</h2>
          <div className="grid md:grid-cols-2 gap-8 mt-12 max-w-4xl mx-auto">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name} className="text-left">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <Avatar>
                      <AvatarImage src={`https://avatar.vercel.sh/${testimonial.name}.png`} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="italic text-muted-foreground">"{testimonial.text}"</p>
                      <p className="font-semibold mt-4">— {testimonial.name}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 md:py-32 bg-secondary backdrop-blur-sm">
         {ctaImage && (
          <Image
            src={ctaImage.imageUrl}
            alt={ctaImage.description}
            fill
            className="object-cover"
            data-ai-hint={ctaImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-primary/80 backdrop-blur-sm" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary-foreground">
            Discover a Place of Comfort and Care
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-primary-foreground/90 text-lg">
            We invite you to visit our home and see for yourself the warm and supportive community we've built.
          </p>
          <Button asChild size="lg" className="mt-8 bg-background text-primary hover:bg-background/90">
            <Link href="/contact">Book Your Personal Tour</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
