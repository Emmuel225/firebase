
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { services } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = services.find((s) => s.slug === params.slug);

  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default function ServiceDetailPage({ params }: Props) {
  const service = services.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  const otherServices = services.filter((s) => s.slug !== params.slug);
  const serviceImage = PlaceHolderImages.find((p) => p.id === service.imageId);

  return (
    <div>
      <section className="bg-secondary py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">{service.title}</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-secondary-foreground">
            {service.shortDescription}
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            {serviceImage && (
              <div className="mb-8 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src={serviceImage.imageUrl}
                  alt={serviceImage.description}
                  width={800}
                  height={500}
                  className="w-full object-cover"
                  data-ai-hint={serviceImage.imageHint}
                />
              </div>
            )}
            <div className="prose prose-lg max-w-none text-muted-foreground prose-h2:font-headline prose-h2:font-bold prose-h2:text-foreground">
              <h2 className="text-3xl">About Our {service.title} Program</h2>
              <p>{service.longDescription}</p>
            </div>
             <Button asChild size="lg" className="mt-12">
              <Link href="/contact">Inquire About {service.title}</Link>
            </Button>
          </div>

          <aside className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Other Services</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {otherServices.map((other) => (
                    <li key={other.slug}>
                      <Link href={`/services/${other.slug}`} className="font-semibold text-primary hover:underline">
                        {other.title}
                      </Link>
                      <p className="text-sm text-muted-foreground mt-1">{other.shortDescription}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}

    