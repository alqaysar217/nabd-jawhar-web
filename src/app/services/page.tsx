import Link from 'next/link';
import { services } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export default function ServicesPage() {
  return (
    <div className="container py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl font-bold">جميع الخدمات</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          اختر الخدمة التي تناسب احتياجاتك واحجز موعدًا بكل سهولة.
        </p>
      </div>

      <div className="mb-8 max-w-lg mx-auto">
        <div className="relative">
          <Input placeholder="ابحث عن خدمة أو مدينة..." className="pe-10 h-12 text-lg" />
          <Search className="absolute end-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => ({ ...service, price: Math.floor(Math.random() * 100) + 50 })).map((service, index) => (
          <Card key={index} className="flex flex-col text-center items-center transition-all hover:shadow-lg hover:-translate-y-1">
            <CardHeader>
              <div className="mx-auto bg-primary/10 p-4 rounded-full">
                <service.icon className="h-10 w-10 text-primary" />
              </div>
              <CardTitle className="pt-4">{service.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow space-y-2">
              <CardDescription>{service.description}</CardDescription>
              <p className="font-bold text-lg text-primary">يبدأ من ${service.price}</p>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full bg-cta text-cta-foreground hover:bg-cta/90">
                <Link href="/request-service">اطلب الخدمة</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
