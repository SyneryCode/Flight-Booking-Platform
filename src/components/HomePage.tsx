import { SearchForm } from "./SearchForm";
import { Shield, Phone, Award, MapPin } from "lucide-react";
import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HomePageProps {
  onSearch: (origin: string, destination: string, date: string, passengers: number) => void;
}

export function HomePage({ onSearch }: HomePageProps) {
  return (
    <div>
      {/* Hero Section */}
      <div className="relative bg-[#1976D2] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1730659147365-c4f21b7ad9d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxFbWlyYXRlcyUyMGFpcmxpbmUlMjBhaXJjcmFmdHxlbnwxfHx8fDE3NjA0NzEyMzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="طائرة الإمارات"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="mb-4">احجز رحلتك الجوية من سوريا بثقة</h1>
            <p className="text-xl opacity-90 mb-8">
              مكتبك الموثوق في سوريا لحجز الرحلات الدولية من جميع المدن السورية بأفضل الأسعار
            </p>
          </div>
        </div>
      </div>

      {/* Search Form */}
      <div className="container mx-auto px-4 -mt-8 relative z-20">
        <SearchForm onSearch={onSearch} />
      </div>

      {/* Why Choose Us */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-[#1976D2] mb-4">لماذا تختار احجزلي؟</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            نحن أكثر من مجرد منصة حجز، نحن شريكك الموثوق لرحلات آمنة ومريحة من جميع المدن السورية
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-[#1976D2]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-[#1976D2]" />
            </div>
            <h3 className="text-[#1976D2] mb-2">نخدم جميع المدن السورية</h3>
            <p className="text-muted-foreground text-sm m-0">
              رحلات من دمشق، حلب، اللاذقية والقامشلي
            </p>
          </Card>

          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-[#D4AF37]" />
            </div>
            <h3 className="text-[#1976D2] mb-2">أسعار تنافسية</h3>
            <p className="text-muted-foreground text-sm m-0">
              نقدم أفضل الأسعار بالليرة السورية مع شفافية كاملة
            </p>
          </Card>

          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-[#1976D2]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-[#1976D2]" />
            </div>
            <h3 className="text-[#1976D2] mb-2">دعم فوري</h3>
            <p className="text-muted-foreground text-sm m-0">
              فريقنا متاح للإجابة على استفساراتك عبر الهاتف
            </p>
          </Card>

          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-[#D4AF37]" />
            </div>
            <h3 className="text-[#1976D2] mb-2">دفع آمن</h3>
            <p className="text-muted-foreground text-sm m-0">
              الدفع نقداً في مكتبنا - لا دفع إلكتروني
            </p>
          </Card>
        </div>
      </div>

      {/* Popular Destinations */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-[#1976D2] mb-4">الوجهات الأكثر طلباً</h2>
            <p className="text-muted-foreground">
              رحلات يومية إلى أشهر المدن العربية والعالمية
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { 
                city: "الرياض", 
                country: "السعودية", 
                price: "1,250,000",
                image: "https://images.unsplash.com/photo-1669529250752-9f5b54b30491?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxSaXlhZGglMjBTYXVkaSUyMEFyYWJpYSUyMGNpdHl8ZW58MXx8fHwxNzYwNDcyMTE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              },
              { 
                city: "إسطنبول", 
                country: "تركيا", 
                price: "950,000",
                image: "https://images.unsplash.com/photo-1706390474044-3ac531efa674?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJc3RhbmJ1bCUyMFR1cmtleSUyMHNreWxpbmV8ZW58MXx8fHwxNzYwNDcyMTE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              },
              { 
                city: "بيروت", 
                country: "لبنان", 
                price: "450,000",
                image: "https://images.unsplash.com/photo-1759403605420-dca1e5c28a48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCZWlydXQlMjBMZWJhbm9uJTIwY2l0eXNjYXBlfGVufDF8fHx8MTc2MDQ3MjExNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              },
              { 
                city: "القاهرة", 
                country: "مصر", 
                price: "780,000",
                image: "https://images.unsplash.com/photo-1692986172150-ec32dccfa5f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxDYWlybyUyMEVneXB0JTIwcHlyYW1pZHN8ZW58MXx8fHwxNzYwNDcyMTE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              },
            ].map((dest) => (
              <Card key={dest.city} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
                <div className="h-48 relative overflow-hidden">
                  <ImageWithFallback
                    src={dest.image}
                    alt={`${dest.city} - ${dest.country}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-3 right-3 bg-[#D4AF37] text-black px-3 py-1 rounded-full text-sm">
                    رحلات يومية
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-[#1976D2] mb-1">{dest.city}</h3>
                  <p className="text-sm text-muted-foreground m-0 mb-3">{dest.country}</p>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-xs text-muted-foreground m-0">ابتداءً من</p>
                      <p className="text-[#D4AF37] m-0">{dest.price} ل.س</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Trust Section */}
      <div className="container mx-auto px-4 py-16">
        <Card className="bg-[#1976D2] text-white p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="mb-4">رحلتك الدولية تبدأ من سوريا بثقة</h2>
              <p className="mb-6 opacity-90">
                نحن مكتب سفر مرخص في دمشق، نخدم المسافرين السوريين من جميع المدن منذ سنوات. 
                كل حجز يتم مراجعته والتأكيد عليه من قبل فريقنا المحترف.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0">
                    ✓
                  </div>
                  <span>مكتب مرخص في دمشق</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0">
                    ✓
                  </div>
                  <span>أسعار واضحة بالليرة السورية</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-[#D4AF37] rounded-full flex items-center justify-center flex-shrink-0">
                    ✓
                  </div>
                  <span>دفع نقدي آمن في المكتب</span>
                </li>
              </ul>
            </div>
            <div className="bg-white/10 p-6 rounded-xl backdrop-blur">
              <h3 className="mb-4">معلومات التواصل</h3>
              <div className="space-y-3 text-sm">
                <p className="m-0 flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  هاتف: +963 11 234 5678
                </p>
                <p className="m-0 flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  موبايل: +963 932 123 456
                </p>
                <p className="m-0 flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  العنوان: دمشق، شارع بغداد، عمارة 45
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
