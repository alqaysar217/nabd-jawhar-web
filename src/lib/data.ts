import type { Service, Nurse, Testimonial } from "@/lib/types";
import { HeartPulse, Baby, Activity, Syringe, Stethoscope } from "lucide-react";
import { PlaceHolderImages } from "./placeholder-images";

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

export const services: Service[] = [
  {
    icon: HeartPulse,
    title: "رعاية المسنين",
    description: "رعاية شاملة لكبار السن تشمل المساعدة في الأنشطة اليومية والمتابعة الصحية.",
  },
  {
    icon: Baby,
    title: "رعاية الأطفال",
    description: "رعاية متخصصة للأطفال وحديثي الولادة، مع ممرضين ذوي خبرة.",
  },
  {
    icon: Activity,
    title: "قياس الضغط والسكر",
    description: "خدمة سريعة لقياس المؤشرات الحيوية في منزلك مع تقديم النصائح.",
  },
  {
    icon: Stethoscope,
    title: "تمريض ما بعد العمليات",
    description: "متابعة دقيقة لحالتك الصحية بعد العمليات الجراحية لضمان الشفاء العاجل.",
  },
  {
    icon: Syringe,
    title: "إعطاء الحقن والمغذيات",
    description: "توفير خدمة إعطاء الحقن الوريدية والعضلية والمحاليل المغذية بأمان.",
  },
];

export const featuredNurses: Nurse[] = [
  {
    id: "1",
    name: "فاطمة علي",
    avatar: findImage('nurse-1'),
    specialization: "رعاية كبار السن",
    experience: 5,
    rating: 4.8,
  },
  {
    id: "2",
    name: "أحمد حسن",
    avatar: findImage('nurse-2'),
    specialization: "تمريض عام",
    experience: 3,
    rating: 4.5,
  },
  {
    id: "3",
    name: "مريم عبدالله",
    avatar: findImage('nurse-3'),
    specialization: "رعاية أطفال",
    experience: 7,
    rating: 4.9,
  },
    {
    id: "4",
    name: "خالد محمد",
    avatar: findImage('nurse-4'),
    specialization: "ما بعد العمليات",
    experience: 4,
    rating: 4.7,
  },
];

export const testimonials: Testimonial[] = [
    {
        quote: "خدمة رائعة وممرضين محترفين. شعرت براحة وأمان كبيرين مع الرعاية التي قدموها لوالدتي. شكرًا نبض جوار!",
        name: "سارة خالد",
        title: "مستخدم للتطبيق",
        avatar: findImage('user-1'),
    },
    {
        quote: "تجربة ممتازة وسهولة في الحجز والمتابعة. الممرضة كانت لطيفة جدًا وذات خبرة. أنصح بهم بشدة.",
        name: "علي الجفري",
        title: "مستخدم للتطبيق",
        avatar: findImage('user-2'),
    },
    {
        quote: "لقد أنقذوني في وقت حرج. استجابة سريعة وممرض مؤهل وصل في الوقت المحدد. منصة لا غنى عنها.",
        name: "نورة سالم",
        title: "مستخدمة للتطبيق",
        avatar: findImage('user-3'),
    }
]
