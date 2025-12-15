import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function BookingConfirmationPage() {
  const confirmationImage = PlaceHolderImages.find(img => img.id === 'confirmation-1');

  return (
    <div className="container mx-auto px-4 py-12 md:py-24 flex items-center justify-center">
      <Card className="w-full max-w-2xl text-center p-8 shadow-xl">
        <CardHeader>
          <div className="mx-auto bg-green-100 rounded-full p-3 w-fit">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <CardTitle className="font-headline text-3xl md:text-4xl mt-6">
            Booking Confirmed!
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-lg">
            Thank you for your order. Your gear is reserved. You'll receive an email confirmation shortly with all the details.
          </p>
          <div className="relative w-full aspect-video rounded-lg overflow-hidden mt-8">
            {confirmationImage && (
              <Image 
                src={confirmationImage.imageUrl} 
                alt="Booking confirmation"
                fill
                className="object-cover"
                data-ai-hint={confirmationImage.imageHint}
              />
            )}
          </div>
          <Button asChild size="lg" className="mt-8 font-bold">
            <Link href="/">Back to Home</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
