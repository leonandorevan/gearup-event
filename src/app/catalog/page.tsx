import Link from 'next/link';
import Image from 'next/image';
import { products } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function CatalogPage() {
  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <header className="mb-8 md:mb-12 text-center">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Equipment Catalog</h1>
        <p className="text-lg text-muted-foreground mt-2">Find the perfect gear for your next DIY event.</p>
      </header>

      <div className="mb-8 flex flex-col md:flex-row gap-4">
        <Input placeholder="Search for gear..." className="flex-grow" />
        <Select>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map(category => (
              <SelectItem key={category} value={category.toLowerCase()}>{category}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="relevance">Relevance</SelectItem>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => {
          const productImage = PlaceHolderImages.find((img) => img.id === product.imageId);
          return (
            <Card key={product.id} className="flex flex-col overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 rounded-lg">
              <CardHeader className="p-0">
                <Link href={`/catalog/${product.id}`} className="block aspect-square relative">
                  {productImage && (
                    <Image
                      src={productImage.imageUrl}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      data-ai-hint={productImage.imageHint}
                    />
                  )}
                </Link>
              </CardHeader>
              <CardContent className="flex-grow p-4">
                <p className="text-sm text-muted-foreground">{product.category}</p>
                <CardTitle className="text-lg font-headline mt-1">
                  <Link href={`/catalog/${product.id}`} className="hover:text-primary transition-colors">{product.name}</Link>
                </CardTitle>
              </CardContent>
              <CardFooter className="p-4 flex justify-between items-center bg-secondary/30">
                <p className="font-semibold text-xl">${product.pricePerDay}<span className="text-sm font-normal text-muted-foreground">/day</span></p>
                <Button asChild>
                  <Link href={`/catalog/${product.id}`}>Book Now</Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
