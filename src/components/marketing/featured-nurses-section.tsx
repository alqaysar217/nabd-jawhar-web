import Image from "next/image";
import Link from "next/link";
import { featuredNurses } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { StarRating } from "@/components/shared/star-rating";

export function FeaturedNursesSection() {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">ممرضون مميزون</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            تعرف على نخبة من أفضل الممرضين والممرضات لدينا، جاهزون لخدمتكم.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredNurses.map((nurse) => (
            <Card key={nurse.id} className="overflow-hidden text-center transition-all hover:shadow-lg hover:-translate-y-1">
              <CardHeader className="p-0">
                <div className="relative h-56 w-full">
                  <Image
                    src={nurse.avatar}
                    alt={nurse.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <h3 className="text-xl font-bold">{nurse.name}</h3>
                <p className="text-primary">{nurse.specialization}</p>
                <div className="flex items-center justify-center mt-2">
                  <StarRating rating={nurse.rating} size={20} />
                  <span className="ms-2 text-sm text-muted-foreground">({nurse.rating})</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{nurse.experience} سنوات خبرة</p>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button asChild className="w-full" variant="outline">
                  <Link href={`/nurses/${nurse.id}`}>عرض الملف الشخصي</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
         <div className="text-center mt-12">
            <Button asChild size="lg">
                <Link href="/nurses">عرض كل الممرضين</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
