"use client";

import Link from "next/link";
import { Menu, Stethoscope } from "lucide-react";
import { usePathname } from "next/navigation";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/services", label: "الخدمات" },
  { href: "/nurses", label: "الممرضين" },
  { href: "/about", label: "من نحن" },
  { href: "/contact", label: "تواصل معنا" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Stethoscope className="h-6 w-6 text-primary" />
          <span className="font-headline text-2xl font-bold text-primary">
            نبض جوار
          </span>
        </Link>

        <nav className="hidden md:flex md:gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-lg font-medium transition-colors hover:text-primary",
                pathname === link.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
           <Button asChild className="hidden md:flex bg-cta text-cta-foreground hover:bg-cta/90">
             <Link href="/request-service">احجز الآن</Link>
           </Button>
           <Button asChild variant="outline" className="hidden md:flex">
             <Link href="/login">تسجيل الدخول</Link>
           </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">فتح القائمة</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="flex flex-col gap-6 pt-12">
                <div className="flex items-center gap-2 px-6">
                  <Stethoscope className="h-8 w-8 text-primary" />
                  <span className="font-headline text-3xl font-bold text-primary">
                    نبض جوار
                  </span>
                </div>
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-2xl font-medium text-foreground hover:text-primary px-6"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="mt-6 flex flex-col gap-4 px-6">
                  <Button asChild className="bg-cta text-cta-foreground hover:bg-cta/90 text-lg">
                     <Link href="/request-service">احجز الآن</Link>
                   </Button>
                   <Button asChild variant="outline" className="text-lg">
                     <Link href="/login">تسجيل الدخول</Link>
                   </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
