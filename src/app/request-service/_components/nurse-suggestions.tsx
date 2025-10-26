import { SuggestNursesOutput } from "@/ai/flows/smart-nurse-suggestion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { StarRating } from "@/components/shared/star-rating";
import { CheckCircle, User, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { featuredNurses } from "@/lib/data";

export function NurseSuggestions({ suggestions }: { suggestions: SuggestNursesOutput }) {
    if (!suggestions || suggestions.length === 0) {
        return (
            <div className="mt-12 text-center border rounded-lg p-8 bg-card">
                <h2 className="font-headline text-3xl font-bold">لم نجد ممرضين متاحين</h2>
                <p className="mt-2 text-muted-foreground">
                    نعتذر، لا يوجد ممرضين يطابقون معايير بحثك في الوقت الحالي. حاول تغيير الموعد أو تفاصيل الطلب.
                </p>
            </div>
        );
    }

    const suggestionsWithAvatars = suggestions.map((nurse, index) => ({
      ...nurse,
      avatar: featuredNurses[index % featuredNurses.length].avatar,
    }));

    return (
        <div className="mt-12">
            <div className="text-center mb-8">
                 <h2 className="font-headline text-3xl md:text-4xl font-bold">الممرضون المقترحون لك</h2>
                 <p className="mt-2 text-muted-foreground">
                    بناءً على طلبك، هذه هي أفضل الخيارات المتاحة.
                 </p>
            </div>
            <div className="space-y-6">
                {suggestionsWithAvatars.map((nurse, index) => (
                    <Card key={index} className="overflow-hidden transition-all hover:shadow-lg">
                        <div className="flex flex-col md:flex-row">
                           <div className="relative h-48 md:h-auto md:w-48 flex-shrink-0">
                                <Image src={nurse.avatar} alt={nurse.name} fill className="object-cover"/>
                            </div>
                           <div className="flex flex-col flex-grow">
                                <CardHeader>
                                    <CardTitle className="text-2xl">{nurse.name}</CardTitle>
                                    <CardDescription className="flex items-center flex-wrap gap-x-4 gap-y-1 pt-2">
                                        <span className="flex items-center gap-1"><User className="w-4 h-4 text-primary" /> {nurse.specialization}</span>
                                        <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-primary" /> {nurse.experienceYears} سنوات خبرة</span>
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <div className="flex items-center gap-2">
                                        <StarRating rating={nurse.rating} size={20} />
                                        <span className="font-bold text-lg">{nurse.rating}</span>
                                    </div>
                                    <div className="mt-4 flex items-center gap-2 text-green-600">
                                      <CheckCircle className="w-5 h-5"/>
                                      <p className="font-medium">{nurse.availability}</p>
                                    </div>
                                </CardContent>
                                <CardFooter className="flex justify-end gap-2 p-4">
                                     <Button variant="ghost">عرض الملف الشخصي</Button>
                                     <Button>اختر واحجز الآن</Button>
                                </CardFooter>
                           </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
