"use client";

import { useState } from 'react';
import { notFound, useRouter } from 'next/navigation';
import Image from 'next/image';
import { products } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { useToast } from '@/hooks/use-toast';
import type { DateRange } from 'react-day-picker';
import { addDays, format } from 'date-fns';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { toast } = useToast();
  const product = products.find((p) => p.id === params.id);
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 4),
  });

  if (!product) {
    notFound();
  }

  const productImage = PlaceHolderImages.find((img) => img.id === product.imageId);
  const otherImages = PlaceHolderImages.filter(img => img.id.startsWith(product.category.toLowerCase().slice(0,3))).slice(0,2);


  const handleBooking = () => {
    if (date?.from && date?.to) {
      toast({
        title: "Added to Cart",
        description: `${product.name} booked from ${format(date.from, 'PPP')} to ${format(date.to, 'PPP')}.`,
      });
      router.push('/checkout');
    } else {
      toast({
        title: "Invalid Dates",
        description: "Please select a valid rental period.",
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div>
          <Carousel className="w-full">
            <CarouselContent>
              {productImage && (
                <CarouselItem>
                  <Card className="overflow-hidden">
                    <div className="aspect-square relative">
                      <Image
                        src={productImage.imageUrl}
                        alt={product.name}
                        fill
                        className="object-cover"
                        data-ai-hint={productImage.imageHint}
                        priority
                      />
                    </div>
                  </Card>
                </CarouselItem>
              )}
               {otherImages.map(img => (
                  <CarouselItem key={img.id}>
                    <Card className="overflow-hidden">
                      <div className="aspect-square relative">
                        <Image
                          src={img.imageUrl}
                          alt={img.description}
                          fill
                          className="object-cover"
                          data-ai-hint={img.imageHint}
                        />
                      </div>
                    </Card>
                  </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="ml-16" />
            <CarouselNext className="mr-16" />
          </Carousel>
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <p className="text-primary font-semibold">{product.category}</p>
            <h1 className="font-headline text-4xl md:text-5xl font-bold mt-1">{product.name}</h1>
            <p className="text-2xl font-semibold mt-4">
              ${product.pricePerDay}
              <span className="text-sm font-normal text-muted-foreground">/day</span>
            </p>
          </div>
          <Separator />
          <p className="text-muted-foreground">{product.description}</p>
          
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-xl">Book Your Dates</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col md:flex-row items-center justify-center gap-4">
              <Calendar
                mode="range"
                selected={date}
                onSelect={setDate}
                numberOfMonths={1}
                disabled={{ before: new Date() }}
              />
            </CardContent>
          </Card>

          <Button onClick={handleBooking} size="lg" className="w-full font-bold text-lg py-6">
            Book Now
          </Button>

        </div>
      </div>
      <div className="mt-12">
        <Separator />
        <div className="mt-8">
            <h2 className="font-headline text-2xl font-bold mb-4">Specifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-muted-foreground">
                {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between border-b py-2">
                        <span className="font-medium text-foreground/80">{key}</span>
                        <span>{value}</span>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}
