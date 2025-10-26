import { ServiceRequestForm } from './_components/service-request-form';

export default function RequestServicePage() {
  return (
    <div className="container py-12">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="font-headline text-5xl font-bold">طلب خدمة جديدة</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            املأ النموذج التالي وسيقوم نظامنا الذكي باقتراح أفضل الممرضين لك.
          </p>
        </div>
        <ServiceRequestForm />
      </div>
    </div>
  );
}
