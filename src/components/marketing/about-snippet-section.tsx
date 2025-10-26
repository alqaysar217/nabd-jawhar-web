import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function AboutSnippetSection() {
    return (
        <section className="py-20 bg-secondary/30">
            <div className="container text-center">
                 <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">نبض جوار في خدمتكم</h2>
                 <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground">
                    "نبض جوار منصة يمنية تقدم خدمات التمريض والرعاية المنزلية بطريقة ذكية وآمنة، عبر ربط المرضى بالممرضين المؤهلين في أقرب وقت."
                 </p>
                 <div className="mt-8">
                     <Button asChild size="lg" variant="outline">
                         <Link href="/about">اعرف المزيد عنا</Link>
                     </Button>
                 </div>
            </div>
        </section>
    );
}
