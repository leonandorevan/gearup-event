import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { products } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, CheckCircle, Radio, CalendarDays } from 'lucide-react';

const featuredProducts = products.slice(0, 4);
const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-1');

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative w-full h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 p-4 max-w-4xl mx-auto">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-4">
            Your Event, Your Gear, Your Way.
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-8">
            High-quality sound, lighting, and DJ equipment for your DIY events. Simple, real-time booking for any occasion.
          </p>
          <Button asChild size="lg" className="font-bold">
            <Link href="/catalog">
              Browse Gear <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <section id="how-it-works" className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="bg-primary text-primary-foreground rounded-full p-4 mb-4">
                <Radio className="w-8 h-8" />
              </div>
              <h3 className="font-headline text-xl font-semibold mb-2">1. Select Your Gear</h3>
              <p className="text-muted-foreground">Browse our catalog and choose from a wide range of professional equipment.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-primary text-primary-foreground rounded-full p-4 mb-4">
                <CalendarDays className="w-8 h-8" />
              </div>
              <h3 className="font-headline text-xl font-semibold mb-2">2. Book Your Dates</h3>
              <p className="text-muted-foreground">Check real-time availability and select your rental period with our smart booking system.</p>
            </div>
            <div className="flex flex-col items-center">
               <div className="bg-primary text-primary-foreground rounded-full p-4 mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="font-headline text-xl font-semibold mb-2">3. Gear Up & Go</h3>
              <p className="text-muted-foreground">Get your gear delivered to your door. Now you're ready to make your event unforgettable.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="featured-gear" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-12">Featured Gear</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => {
              const productImage = PlaceHolderImages.find((img) => img.id === product.imageId);
              return (
                <Card key={product.id} className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardHeader className="p-0">
                    <div className="aspect-square relative">
                      {productImage && (
                        <Image
                          src={productImage.imageUrl}
                          alt={product.name}
                          fill
                          className="object-cover"
                          data-ai-hint={productImage.imageHint}
                        />
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow p-4">
                    <h3 className="font-headline text-lg font-semibold">{product.name}</h3>
                    <p className="text-sm text-muted-foreground">{product.category}</p>
                  </CardContent>
                  <CardFooter className="p-4 flex justify-between items-center">
                    <p className="font-semibold text-lg">${product.pricePerDay}<span className="text-sm font-normal text-muted-foreground">/day</span></p>
                    <Button asChild variant="outline">
                      <Link href={`/catalog/${product.id}`}>Details</Link>
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/catalog">View Full Catalog</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
