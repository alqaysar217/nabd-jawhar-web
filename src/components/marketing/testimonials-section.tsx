import Image from 'next/image';
import { testimonials } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { StarRating } from '../shared/star-rating';

export function TestimonialsSection() {
    return (
        <section className="py-16">
            <div className="container">
                <div className="text-center mb-12">
                    <h2 className="font-headline text-4xl md:text-5xl font-bold">ماذا يقول عملاؤنا؟</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        آراء وتقييمات نفخر بها من عملائنا الأعزاء.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((testimonial, index) => (
                        <Card key={index} className="flex flex-col justify-between bg-secondary/30">
                            <CardContent className="p-6">
                                <StarRating rating={5} className='mb-4' />
                                <blockquote className="text-muted-foreground italic border-e-4 border-primary pe-4">"{testimonial.quote}"</blockquote>
                            </CardContent>
                            <div className="flex items-center gap-4 p-6 pt-0">
                                <Avatar>
                                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-bold">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
