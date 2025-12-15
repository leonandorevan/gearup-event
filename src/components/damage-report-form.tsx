"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  assessDamageRepairCost,
  type AssessDamageRepairCostOutput,
} from '@/ai/flows/assess-damage-repair-cost';
import { products } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2 } from 'lucide-react';

const formSchema = z.object({
  equipmentType: z.string().min(1, { message: 'Please select an equipment type.' }),
  damageDescription: z.string().min(20, { message: 'Please provide a detailed description (at least 20 characters).' }),
  photo: z.custom<FileList>().refine(files => files?.length > 0, 'A photo of the damage is required.'),
});

type FormValues = z.infer<typeof formSchema>;

export function DamageReportForm() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AssessDamageRepairCostOutput | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      equipmentType: '',
      damageDescription: '',
    },
  });

  const fileRef = form.register("photo");

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    setResult(null);

    const file = values.photo[0];
    if (!file) {
      toast({ title: 'Error', description: 'No file selected.', variant: 'destructive' });
      setIsLoading(false);
      return;
    }
    
    // Convert file to data URI
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const photoDataUri = reader.result as string;

      try {
        const response = await assessDamageRepairCost({
          equipmentType: values.equipmentType,
          damageDescription: values.damageDescription,
          photoDataUri: photoDataUri,
        });
        setResult(response);
        toast({
          title: 'Assessment Complete',
          description: 'The AI has provided a repair cost estimate.',
        });
      } catch (error) {
        console.error('AI assessment failed:', error);
        toast({
          title: 'Assessment Failed',
          description: 'Could not get a response from the AI. Please try again.',
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
    };
    reader.onerror = () => {
        toast({ title: 'Error', description: 'Failed to read file.', variant: 'destructive' });
        setIsLoading(false);
    };
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <Card>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle>Submit a Damage Report</CardTitle>
              <CardDescription>Fill out the details below to get an AI-powered assessment.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FormField
                control={form.control}
                name="equipmentType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Equipment Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a product" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {products.map((product) => (
                          <SelectItem key={product.id} value={product.name}>
                            {product.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="damageDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Damage Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Large crack on the speaker casing, a knob is broken off..."
                        {...field}
                        rows={5}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                  control={form.control}
                  name="photo"
                  render={({ field }) => {
                    return (
                      <FormItem>
                        <FormLabel>Damage Photo</FormLabel>
                        <FormControl>
                          <Input type="file" accept="image/*" {...fileRef} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    );
                  }}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Assessing...
                  </>
                ) : (
                   <>
                    <Wand2 className="mr-2 h-4 w-4" />
                    Assess Damage
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      <div className="flex items-center justify-center">
        {isLoading && (
          <div className="text-center text-muted-foreground">
            <Loader2 className="mx-auto h-12 w-12 animate-spin mb-4" />
            <p className="font-semibold">AI is analyzing the damage...</p>
            <p>This may take a moment.</p>
          </div>
        )}
        {result && (
          <Card className="w-full bg-secondary">
             <CardHeader>
              <CardTitle className="font-headline text-2xl flex items-center gap-2">
                <Wand2 /> AI Assessment Result
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-muted-foreground">Estimated Repair Cost</h3>
                <p className="text-3xl font-bold text-primary">{result.estimatedRepairCost}</p>
              </div>
               <div>
                <h3 className="text-sm font-semibold text-muted-foreground">Repair Recommendations</h3>
                <p className="text-foreground/90">{result.repairRecommendations}</p>
              </div>
            </CardContent>
          </Card>
        )}
        {!isLoading && !result && (
            <div className="text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg w-full">
                <Wand2 className="mx-auto h-12 w-12 mb-4" />
                <p className="font-semibold">Awaiting Assessment</p>
                <p>Results will be displayed here once you submit a report.</p>
            </div>
        )}
      </div>
    </div>
  );
}
