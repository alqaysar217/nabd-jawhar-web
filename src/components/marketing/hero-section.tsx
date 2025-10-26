import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');

export function HeroSection() {
  return (
    <section className="relative h-[calc(100vh-4rem)] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover"
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex h-full items-center justify-center">
        <div className="container text-center text-white">
          <h1 className="font-headline text-5xl md:text-7xl drop-shadow-lg">
            رعايتكم تبدأ من نبضنا، في راحة منزلكم
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-slate-200 drop-shadow-md">
            منصة ذكية لخدمات التمريض والرعاية المنزلية، تربط المرضى بالممرضين المؤهلين بسهولة وأمان.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="bg-cta text-cta-foreground hover:bg-cta/90 text-xl px-10 py-7">
              <Link href="/request-service">احجز خدمة الآن</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
