
import Image from 'next/image';
import type { Metadata } from 'next';
import { Heart, Landmark, Trophy } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about the mission, history, and values that make Bloomfield Comfort Home a special place for residents and their families.',
};

const PageHeader = () => (
  <section className="bg-secondary py-16 md:py-20">
    <div className="container mx-auto px-4 text-center">
      <h1 className="text-4xl md:text-5xl font-bold font-headline">About Bloomfield Comfort Home</h1>
      <p className="mt-4 max-w-2xl mx-auto text-lg text-secondary-foreground">
        Discover the heart and history behind our commitment to exceptional senior living.
      </p>
    </div>
  </section>
);

const MissionSection = () => {
  const missionImage = PlaceHolderImages.find(p => p.id === 'about-mission');
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold font-headline mb-4 flex items-center gap-3">
              <Heart className="h-8 w-8 text-primary" />
              Our Mission
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              Our mission is to create a warm, welcoming, and supportive community that enhances the quality of life for every resident. We are committed to providing personalized, compassionate care that respects individual dignity, promotes independence, and offers peace of mind to families.
            </p>
            <p className="text-lg text-muted-foreground">
              We strive to be more than just a facility; we aim to be a true home where residents feel valued, safe, and part of a larger family.
            </p>
          </div>
          {missionImage && (
            <div className="rounded-lg overflow-hidden shadow-xl">
              <Image
                src={missionImage.imageUrl}
                alt={missionImage.description}
                width={600}
                height={400}
                className="object-cover"
                data-ai-hint={missionImage.imageHint}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const HistorySection = () => {
  const historyImage = PlaceHolderImages.find(p => p.id === 'about-history');
  return (
    <section className="py-16 md:py-24 bg-accent/50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
           {historyImage && (
            <div className="rounded-lg overflow-hidden shadow-xl order-last md:order-first">
              <Image
                src={historyImage.imageUrl}
                alt={historyImage.description}
                width={600}
                height={400}
                className="object-cover"
                data-ai-hint={historyImage.imageHint}
              />
            </div>
          )}
          <div>
            <h2 className="text-3xl font-bold font-headline mb-4 flex items-center gap-3">
              <Landmark className="h-8 w-8 text-primary" />
              Our History
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              Founded in 1998 by the Bloomfield family, our home was built on the principle of providing care that we would want for our own parents. Starting from a single, beautifully restored historic house, we have grown into a modern community while retaining the intimate, family-oriented atmosphere that defined our beginnings.
            </p>
            <p className="text-lg text-muted-foreground">
              For over two decades, we have been a trusted part of the Bloomfield community, evolving our services and facilities to meet the changing needs of seniors while holding fast to our founding values.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const ValuesSection = () => (
  <section className="py-16 md:py-24">
    <div className="container mx-auto px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4 flex items-center justify-center gap-3">
        <Trophy className="h-8 w-8 text-primary" />
        Our Core Values
      </h2>
      <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground mb-12">
        These principles guide every decision we make and every action we take.
      </p>
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <div className="p-6">
          <h3 className="text-2xl font-semibold font-headline">Dignity</h3>
          <p className="mt-2 text-muted-foreground">Treating every resident with the utmost respect and honoring their life experiences.</p>
        </div>
        <div className="p-6">
          <h3 className="text-2xl font-semibold font-headline">Compassion</h3>
          <p className="mt-2 text-muted-foreground">Providing care with kindness, empathy, and a genuine desire to help.</p>
        </div>
        <div className="p-6">
          <h3 className="text-2xl font-semibold font-headline">Community</h3>
          <p className="mt-2 text-muted-foreground">Fostering a sense of belonging and connection among residents, staff, and families.</p>
        </div>
      </div>
    </div>
  </section>
);


export default function AboutPage() {
  return (
    <div>
      <PageHeader />
      <MissionSection />
      <HistorySection />
      <ValuesSection />
    </div>
  );
}

    