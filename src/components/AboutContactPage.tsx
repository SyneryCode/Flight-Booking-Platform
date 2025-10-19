import { Card } from "./ui/card";
import { Phone, Mail, MapPin, Clock, Shield, Award, Users, CheckCircle } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

export function AboutContactPage() {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-[#1976D2] text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-4">مكتب احجزلي للسفر - دمشق</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            شريكك الموثوق لرحلات آمنة ومريحة منذ أكثر من 10 سنوات
          </p>
        </div>
      </div>

      {/* About Us */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-[#1976D2] mb-6">من نحن؟</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                مكتب احجزلي للسفر هو واحد من أعرق مكاتب السفر المرخصة في دمشق، متخصص في 
                حجز تذاكر الطيران الدولية للمسافرين السوريين.
              </p>
              <p>
                نفخر بخدمة آلاف العملاء سنوياً، ونقدم لهم أفضل الأسعار والخدمات المتميزة 
                لرحلات إلى جميع أنحاء العالم، مع التركيز على الوجهات العربية والإقليمية.
              </p>
              <p>
                مكتبنا الواقع في قلب دمشق على شارع بغداد يستقبل العملاء يومياً لتقديم 
                الاستشارات المجانية ومساعدتهم في اختيار أفضل رحلة تناسب احتياجاتهم.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="text-center p-4 bg-[#1976D2]/5 rounded-lg">
                <p className="text-[#1976D2] m-0 mb-1">+10</p>
                <p className="text-sm text-muted-foreground m-0">سنوات خبرة</p>
              </div>
              <div className="text-center p-4 bg-[#D4AF37]/10 rounded-lg">
                <p className="text-[#1976D2] m-0 mb-1">5000+</p>
                <p className="text-sm text-muted-foreground m-0">عميل سعيد</p>
              </div>
              <div className="text-center p-4 bg-[#1976D2]/5 rounded-lg">
                <p className="text-[#1976D2] m-0 mb-1">20+</p>
                <p className="text-sm text-muted-foreground m-0">وجهة دولية</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjA0NjA1NjB8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="مكتب احجزلي"
              className="w-full h-[400px] object-cover rounded-2xl shadow-lg"
            />
            <div className="absolute -bottom-6 -right-6 bg-[#D4AF37] text-black p-6 rounded-xl shadow-lg">
              <p className="m-0 mb-1">مكتب مرخص</p>
              <p className="text-sm opacity-80 m-0">وزارة السياحة السورية</p>
            </div>
          </div>
        </div>

        {/* Our Values */}
        <div className="mb-16">
          <h2 className="text-[#1976D2] text-center mb-12">قيمنا ومميزاتنا</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="p-6 text-center">
              <div className="w-16 h-16 bg-[#1976D2]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-[#1976D2]" />
              </div>
              <h3 className="text-[#1976D2] mb-2">الموثوقية</h3>
              <p className="text-sm text-muted-foreground m-0">
                مكتب مرخص ومراقب من قبل الجهات الرسمية
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-16 h-16 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-[#D4AF37]" />
              </div>
              <h3 className="text-[#1976D2] mb-2">أفضل الأسعار</h3>
              <p className="text-sm text-muted-foreground m-0">
                نضمن لك أسعار منافسة مع شفافية كاملة
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-16 h-16 bg-[#1976D2]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-[#1976D2]" />
              </div>
              <h3 className="text-[#1976D2] mb-2">خدمة مميزة</h3>
              <p className="text-sm text-muted-foreground m-0">
                فريق محترف ومتخصص في خدمتك
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-16 h-16 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-[#D4AF37]" />
              </div>
              <h3 className="text-[#1976D2] mb-2">راحة البال</h3>
              <p className="text-sm text-muted-foreground m-0">
                نتابع حجزك حتى لحظة السفر
              </p>
            </Card>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-[#1976D2] text-center mb-12">تواصل معنا</h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Contact Info */}
            <Card className="p-8">
              <h3 className="text-[#1976D2] mb-6">معلومات الاتصال</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#1976D2]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[#1976D2]" />
                  </div>
                  <div>
                    <p className="m-0 mb-1">العنوان</p>
                    <p className="text-muted-foreground m-0">
                      دمشق، شارع بغداد، عمارة 45، الطابق الأول
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#1976D2]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-[#1976D2]" />
                  </div>
                  <div>
                    <p className="m-0 mb-1">أرقام الهاتف</p>
                    <p className="text-muted-foreground m-0">
                      هاتف أرضي: <a href="tel:+963112345678" className="text-[#1976D2] hover:underline">+963 11 234 5678</a>
                    </p>
                    <p className="text-muted-foreground m-0">
                      موبايل: <a href="tel:+963932123456" className="text-[#1976D2] hover:underline">+963 932 123 456</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#1976D2]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-[#1976D2]" />
                  </div>
                  <div>
                    <p className="m-0 mb-1">البريد الإلكتروني</p>
                    <p className="text-muted-foreground m-0" dir="ltr">
                      <a href="mailto:booking@7jzli.sy" className="text-[#1976D2] hover:underline">
                        booking@7jzli.sy
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#1976D2]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-[#1976D2]" />
                  </div>
                  <div>
                    <p className="m-0 mb-1">أوقات العمل</p>
                    <p className="text-muted-foreground m-0">السبت - الخميس: 9:00 ص - 6:00 م</p>
                    <p className="text-muted-foreground m-0">الجمعة: مغلق</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Map */}
            <Card className="p-8">
              <h3 className="text-[#1976D2] mb-6">موقعنا على الخريطة</h3>
              <div className="w-full h-[400px] bg-gray-200 rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26530.157891948147!2d36.29128!3d33.51315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1518e6dc413cc6a7%3A0x6b9f66ebd1e394f2!2sBaghdad%20St%2C%20Damascus%2C%20Syria!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="موقع المكتب"
                ></iframe>
              </div>
            </Card>
          </div>

          {/* Call to Action */}
          <Card className="p-8 bg-[#1976D2] text-white text-center">
            <h3 className="mb-4">زوروا مكتبنا اليوم</h3>
            <p className="mb-6 opacity-90 max-w-2xl mx-auto">
              نحن في انتظاركم في مكتبنا بدمشق لمساعدتكم في حجز رحلتكم القادمة. 
              فريقنا جاهز للإجابة على جميع استفساراتكم وتقديم أفضل العروض.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="tel:+963112345678">
                <Button className="bg-[#D4AF37] hover:bg-[#C19B2A] text-black">
                  <Phone className="ml-2 w-4 h-4" />
                  اتصل بنا الآن
                </Button>
              </a>
              <a href="mailto:booking@7jzli.sy">
                <Button variant="outline" className="bg-white text-[#1976D2] hover:bg-gray-100">
                  <Mail className="ml-2 w-4 h-4" />
                  راسلنا عبر البريد
                </Button>
              </a>
            </div>
          </Card>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-[#1976D2] text-center mb-12">الأسئلة الشائعة</h2>
        
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="bg-white border rounded-lg px-6">
              <AccordionTrigger className="text-right hover:text-[#1976D2]">
                هل يمكن تغيير التذكرة لاحقاً؟
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                نعم، يمكن تغيير التذكرة حسب سياسة شركة الطيران. قد تنطبق رسوم إضافية 
                حسب نوع التذكرة ووقت التغيير. ننصح دائماً بقراءة شروط التذكرة قبل الحجز.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-white border rounded-lg px-6">
              <AccordionTrigger className="text-right hover:text-[#1976D2]">
                ما هي شروط الدخول إلى السعودية؟
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                تختلف شروط الدخول حسب نوع التأشيرة (سياحية، عمرة، عمل، إلخ). 
                ننصح بالتواصل معنا مباشرة للحصول على أحدث المعلومات حول متطلبات 
                السفر والتأشيرة للوجهة المطلوبة.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="bg-white border rounded-lg px-6">
              <AccordionTrigger className="text-right hover:text-[#1976D2]">
                هل تشمل الرحلة الأمتعة؟
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                يعتمد ذلك على شركة الطيران ونوع التذكرة. معظم الرحلات تشمل حقيبة يد 
                (7-10 كغ) وحقيبة مسجلة (20-30 كغ). سنوضح لك تفاصيل الأمتعة المسموحة 
                عند الحجز.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="bg-white border rounded-lg px-6">
              <AccordionTrigger className="text-right hover:text-[#1976D2]">
                كيف يتم الدفع؟
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                الدفع يتم نقداً بالليرة السورية في مكتبنا بدمشق. لا نقبل الدفع 
                الإلكتروني لضمان أمان معاملاتكم. بعد تأكيد الحجز هاتفياً، يمكنكم 
                زيارة المكتب لإتمام الدفع واستلام التذكرة.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="bg-white border rounded-lg px-6">
              <AccordionTrigger className="text-right hover:text-[#1976D2]">
                كم من الوقت يستغرق تأكيد الحجز؟
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                عادة ما يتم تأكيد الحجز خلال ساعة واحدة من إرسال الطلب. سيتصل بكم 
                أحد موظفينا للتأكيد وتحديد موعد لزيارة المكتب. في الحالات العاجلة، 
                يمكنكم الاتصال بنا مباشرة.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6" className="bg-white border rounded-lg px-6">
              <AccordionTrigger className="text-right hover:text-[#1976D2]">
                هل تقدمون خدمات أخرى غير حجز الطيران؟
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                نعم، نقدم أيضاً خدمات حجز الفنادق، تأمين السفر، واستشارات حول 
                التأشيرات. تواصلوا معنا لمعرفة المزيد عن خدماتنا الشاملة.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  );
}
