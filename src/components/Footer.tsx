import { Phone, Mail, MapPin, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {/* About */}
          <div className="space-y-4">
            <h3 className="text-[#D4AF37] mb-4">مكتب احجزلي للسفر</h3>
            <p className="text-gray-300 leading-relaxed">
              مكتبكم الموثوق لحجز الرحلات الدولية من سوريا إلى جميع أنحاء العالم. 
              نقدم أفضل الأسعار وخدمة عملاء متميزة.
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-[#D4AF37] mb-4">تواصل معنا</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <p className="m-0 text-gray-300">هاتف أرضي: <span className="text-white" dir="ltr">+963 11 234 5678</span></p>
                  <p className="m-0 text-gray-300">موبايل: <span className="text-white" dir="ltr">+963 932 123 456</span></p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <a href="mailto:booking@7jzli.sy" className="text-gray-300 hover:text-[#D4AF37] transition-colors" dir="ltr">
                  booking@7jzli.sy
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <p className="m-0 text-gray-300 leading-relaxed">دمشق، شارع بغداد، عمارة 45، الطابق الأول</p>
              </div>
            </div>
          </div>

          {/* Working Hours */}
          <div className="space-y-4">
            <h3 className="text-[#D4AF37] mb-4">أوقات العمل</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <p className="m-0 text-white">السبت - الخميس</p>
                  <p className="m-0 text-gray-300">9:00 صباح��ً - 6:00 مساءً</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 flex-shrink-0"></div>
                <p className="m-0 text-gray-300">الجمعة: مغلق</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center">
          <p className="m-0 text-gray-400">
            © 2025 احجزلي - جميع الحقوق محفوظة | مكتب السفر المرخص في سوريا
          </p>
        </div>
      </div>
    </footer>
  );
}
