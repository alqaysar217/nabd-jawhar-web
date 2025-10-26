import Link from "next/link";
import { Stethoscope, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary/30 border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col items-start gap-4 lg:col-span-1">
             <Link href="/" className="flex items-center gap-2">
              <Stethoscope className="h-8 w-8 text-primary" />
              <span className="font-headline text-3xl font-bold text-primary">
                نبض جوار
              </span>
            </Link>
            <p className="text-muted-foreground">
              رعايتكم تبدأ من نبضنا، في راحة منزلكم.
            </p>
          </div>
          
          <div className="lg:mx-auto">
            <h3 className="font-bold text-lg mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary">من نحن</Link></li>
              <li><Link href="/services" className="text-muted-foreground hover:text-primary">الخدمات</Link></li>
              <li><Link href="/nurses" className="text-muted-foreground hover:text-primary">الممرضين</Link></li>
              <li><Link href="/faq" className="text-muted-foreground hover:text-primary">الأسئلة الشائعة</Link></li>
            </ul>
          </div>

          <div className="lg:mx-auto">
            <h3 className="font-bold text-lg mb-4">تواصل معنا</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-primary" />
                <span>support@nabdjawar.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-primary" />
                <span>+967 123 456 789</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                <span>صنعاء، اليمن</span>
              </li>
            </ul>
          </div>
          
          <div className="lg:mx-auto">
             <h3 className="font-bold text-lg mb-4">تابعنا</h3>
             <div className="flex space-x-4 rtl:space-x-reverse">
                <a href="#" aria-label="Facebook" className="text-muted-foreground hover:text-primary"><svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7.02h-2.54v-2.89h2.54v-2.2c0-2.52 1.5-3.9 3.8-3.9 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.89h-2.33v7.02c4.78-.75 8.44-4.9 8.44-9.9C22 6.53 17.5 2.04 12 2.04z"/></svg></a>
                <a href="#" aria-label="Twitter" className="text-muted-foreground hover:text-primary"><svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22.46 6c-.77.35-1.6.58-2.46.67.88-.53 1.56-1.37 1.88-2.38-.83.49-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.22-1.95-.55v.05c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.94.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.35 0-.69-.02-1.03-.06C2.94 19.28 5.16 20 7.58 20c7.85 0 12.14-6.52 12.14-12.14 0-.18 0-.37-.01-.55.83-.6 1.56-1.36 2.13-2.22z"/></svg></a>
                <a href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary"><svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6m12.4 2.8a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0M12 6a6 6 0 1 1 0 12 6 6 0 0 1 0-12m0 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg></a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} نبض جوار. جميع الحقوق محفوظة.</p>
          <div className="mt-2 space-x-4 rtl:space-x-reverse">
             <Link href="/privacy-policy" className="hover:text-primary">سياسة الخصوصية</Link>
             <span>&bull;</span>
             <Link href="/terms" className="hover:text-primary">الشروط والأحكام</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
