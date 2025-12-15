import { DamageReportForm } from '@/components/damage-report-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DamageReportPage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
         <h1 className="font-headline text-2xl font-bold">Damage Report Assessment</h1>
         <p className="text-muted-foreground">
          Use the AI-powered tool to assess equipment damage and estimate repair costs.
        </p>
      </header>
     
      <DamageReportForm />
    </div>
  );
}
