"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { ar } from "date-fns/locale";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, SelectGroup } from "@/components/ui/select";
import { Calendar as CalendarIcon, Loader2, MapPin } from "lucide-react";

import { services } from "@/lib/data";
import { cn } from "@/lib/utils";
import { suggestNurses, SuggestNursesOutput } from "@/ai/flows/smart-nurse-suggestion";
import { NurseSuggestions } from "./nurse-suggestions";

const formSchema = z.object({
  fullName: z.string().min(2, { message: "الاسم الكامل مطلوب." }),
  phone: z.string().min(9, { message: "رقم هاتف صحيح مطلوب." }),
  email: z.string().email({ message: "بريد إلكتروني صحيح مطلوب." }),
  address: z.string().min(5, { message: "العنوان مطلوب." }),
  serviceType: z.string({ required_error: "الرجاء اختيار نوع الخدمة." }),
  notes: z.string().optional(),
  recipient: z.enum(["self", "other"], { required_error: "الرجاء تحديد مستلم الخدمة." }),
  recipientName: z.string().optional(),
  recipientAge: z.coerce.number().optional(),
  recipientCondition: z.string().optional(),
  appointmentDate: z.date({ required_error: "تاريخ الموعد مطلوب." }),
}).refine(data => {
    if (data.recipient === 'other') {
        return !!data.recipientName && !!data.recipientAge && !!data.recipientCondition;
    }
    return true;
}, {
    message: "يجب تعبئة بيانات المستفيد.",
    path: ['recipientName'],
});

export function ServiceRequestForm() {
    const [isLoading, setIsLoading] = useState(false);
    const [suggestions, setSuggestions] = useState<SuggestNursesOutput | null>(null);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            fullName: "",
            phone: "",
            email: "",
            address: "",
            recipient: "self",
            notes: "",
        },
    });

    const recipient = form.watch("recipient");

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsLoading(true);
        setSuggestions(null);
        try {
            const availability = format(values.appointmentDate, "PPP", { locale: ar });
            const patientDetails = values.recipient === 'other' 
                ? `اسم المستفيد: ${values.recipientName}, العمر: ${values.recipientAge}, الحالة: ${values.recipientCondition}`
                : 'الخدمة للمستخدم نفسه.';
            
            const result = await suggestNurses({
                serviceType: values.serviceType,
                location: values.address,
                availability,
                patientDetails: `${patientDetails}\n\nملاحظات إضافية: ${values.notes || 'لا يوجد'}`,
            });

            setSuggestions(result);
        } catch (error) {
            console.error("Error suggesting nurses:", error);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 p-8 border rounded-lg bg-card shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField control={form.control} name="fullName" render={({ field }) => (
                        <FormItem><FormLabel>الاسم الكامل</FormLabel><FormControl><Input placeholder="مثال: أحمد محمد" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="phone" render={({ field }) => (
                        <FormItem><FormLabel>رقم الهاتف</FormLabel><FormControl><Input placeholder="771234567" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                </div>

                <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem><FormLabel>البريد الإلكتروني</FormLabel><FormControl><Input placeholder="email@example.com" {...field} /></FormControl><FormMessage /></FormItem>
                )} />

                <FormField control={form.control} name="address" render={({ field }) => (
                    <FormItem><FormLabel>العنوان (مع اختيار الموقع على الخريطة)</FormLabel><FormControl><div className="relative"><Input placeholder="مثال: صنعاء، شارع حدة" className="pe-10" {...field} /><MapPin className="absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"/></div></FormControl><FormMessage /></FormItem>
                )} />

                <FormField control={form.control} name="serviceType" render={({ field }) => (
                    <FormItem><FormLabel>نوع الخدمة المطلوبة</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="اختر نوع الخدمة" /></SelectTrigger></FormControl>
                            <SelectContent><SelectGroup>
                                {services.map(s => <SelectItem key={s.title} value={s.title}>{s.title}</SelectItem>)}
                            </SelectGroup></SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                )} />
                
                <FormField control={form.control} name="appointmentDate" render={({ field }) => (
                    <FormItem className="flex flex-col"><FormLabel>اختيار الموعد (تاريخ + وقت)</FormLabel>
                        <Popover>
                            <PopoverTrigger asChild>
                                <FormControl>
                                    <Button variant={"outline"} className={cn("w-full ps-3 text-start font-normal", !field.value && "text-muted-foreground")}>
                                        {field.value ? (format(field.value, "PPP", { locale: ar })) : (<span>اختر تاريخًا</span>)}
                                        <CalendarIcon className="ms-auto h-4 w-4 opacity-50" />
                                    </Button>
                                </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date < new Date() || date < new Date("1900-01-01")} initialFocus />
                            </PopoverContent>
                        </Popover>
                        <FormMessage />
                    </FormItem>
                )} />

                <FormField control={form.control} name="recipient" render={({ field }) => (
                    <FormItem className="space-y-3"><FormLabel>هل الخدمة لك أم لشخص آخر؟</FormLabel>
                        <FormControl>
                            <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4">
                                <FormItem className="flex items-center space-x-2 space-x-reverse"><FormControl><RadioGroupItem value="self" /></FormControl><FormLabel className="font-normal">لي</FormLabel></FormItem>
                                <FormItem className="flex items-center space-x-2 space-x-reverse"><FormControl><RadioGroupItem value="other" /></FormControl><FormLabel className="font-normal">لشخص آخر</FormLabel></FormItem>
                            </RadioGroup>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )} />

                {recipient === "other" && (
                    <div className="space-y-4 border p-4 rounded-md bg-secondary/30">
                         <h3 className="font-medium">بيانات المستفيد من الخدمة</h3>
                        <FormField control={form.control} name="recipientName" render={({ field }) => (
                            <FormItem><FormLabel>اسم المستفيد</FormLabel><FormControl><Input placeholder="اسم الشخص" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="recipientAge" render={({ field }) => (
                            <FormItem><FormLabel>عمر المستفيد</FormLabel><FormControl><Input type="number" placeholder="العمر بالسنوات" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                        <FormField control={form.control} name="recipientCondition" render={({ field }) => (
                            <FormItem><FormLabel>الحالة الصحية للمستفيد</FormLabel><FormControl><Textarea placeholder="وصف موجز للحالة الصحية" {...field} /></FormControl><FormMessage /></FormItem>
                        )} />
                    </div>
                )}
                
                <FormField control={form.control} name="notes" render={({ field }) => (
                    <FormItem><FormLabel>ملاحظات إضافية</FormLabel><FormControl><Textarea placeholder="أي تفاصيل إضافية تود إعلام الممرض بها..." {...field} /></FormControl><FormMessage /></FormItem>
                )} />

                <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                    {isLoading ? <><Loader2 className="me-2 h-4 w-4 animate-spin" /> جاري البحث...</> : "تأكيد الطلب"}
                </Button>
            </form>
        </Form>
        {isLoading && (<div className="text-center p-8"><Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" /><p className="mt-2 text-muted-foreground">يقوم الذكاء الاصطناعي بالبحث عن أفضل الخيارات لك...</p></div>)}
        {suggestions && <NurseSuggestions suggestions={suggestions} />}
        </div>
    );
}
