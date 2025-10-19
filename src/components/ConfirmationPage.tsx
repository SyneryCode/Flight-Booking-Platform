import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { CheckCircle, Phone, Mail, MapPin, Clock } from "lucide-react";
import { Flight } from "./FlightCard";
import { BookingData } from "./BookingFormPage";

interface ConfirmationPageProps {
  flight: Flight;
  bookingData: BookingData;
  onBackHome: () => void;
}

export function ConfirmationPage({ flight, bookingData, onBackHome }: ConfirmationPageProps) {
  const bookingReference = `7JZ-${Date.now().toString().slice(-8)}`;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        {/* Success Icon */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-16 h-16 text-green-600" />
          </div>
          <h1 className="text-[#1976D2] mb-2">تم استلام طلب الحجز بنجاح!</h1>
          <p className="text-muted-foreground">
            رقم الطلب: <span className="text-[#D4AF37]">{bookingReference}</span>
          </p>
        </div>

        {/* Next Steps */}
        <Card className="p-8 mb-6">
          <h2 className="text-[#1976D2] mb-6 text-center">الخطوات القادمة</h2>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-[#1976D2] text-white rounded-full flex items-center justify-center flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="mb-2">مراجعة الطلب</h3>
                <p className="text-muted-foreground text-sm m-0">
                  سيقوم فريقنا بمراجعة طلبك والتحقق من توفر المقاعد على الرحلة المختارة
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-[#1976D2] text-white rounded-full flex items-center justify-center flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="mb-2">الاتصال بك</h3>
                <p className="text-muted-foreground text-sm m-0">
                  سنتصل بك خلال <strong className="text-foreground">ساعة واحدة</strong> على الرقم {bookingData.phone} 
                  لتأكيد الحجز والسعر النهائي
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-[#1976D2] text-white rounded-full flex items-center justify-center flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="mb-2">زيارة المكتب</h3>
                <p className="text-muted-foreground text-sm m-0">
                  قم بزيارة مكتبنا في دمشق لإتمام الدفع واستلام التذكرة. 
                  الدفع يتم نقداً بالليرة السورية.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Booking Details */}
        <Card className="p-6 mb-6">
          <h3 className="text-[#1976D2] mb-4">تفاصيل الحجز</h3>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground m-0">اسم مقدم الطلب</p>
              <p className="m-0">{bookingData.fullName}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground m-0">رقم الهاتف</p>
              <p className="m-0" dir="ltr">{bookingData.phone}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground m-0">البريد الإلكتروني</p>
              <p className="m-0" dir="ltr">{bookingData.email}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground m-0">عدد الركاب</p>
              <p className="m-0">{bookingData.passengers.length}</p>
            </div>
          </div>

          <div className="h-px bg-border my-6"></div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground m-0">الرحلة</p>
              <p className="m-0">{flight.airline}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground m-0">المسار</p>
              <p className="m-0">{flight.from} ← {flight.to}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground m-0">التاريخ</p>
              <p className="m-0">{flight.date}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground m-0">وقت المغادرة</p>
              <p className="m-0">{flight.departureTime}</p>
            </div>
          </div>
        </Card>

        {/* Office Information */}
        <Card className="p-6 bg-[#1976D2] text-white mb-6">
          <h3 className="mb-6 text-center">معلومات المكتب</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-1" />
              <div>
                <p className="m-0 mb-1 opacity-90">العنوان</p>
                <p className="m-0">دمشق، شارع بغداد، عمارة 45، الطابق الأول</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-1" />
              <div>
                <p className="m-0 mb-1 opacity-90">أوقات العمل</p>
                <p className="m-0">السبت - الخميس: 9:00 ص - 6:00 م</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-1" />
              <div>
                <p className="m-0 mb-1 opacity-90">للاستفسار</p>
                <p className="m-0">+963 11 234 5678</p>
                <p className="m-0">+963 932 123 456</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-1" />
              <div>
                <p className="m-0 mb-1 opacity-90">البريد الإلكتروني</p>
                <p className="m-0" dir="ltr">booking@7jzli.sy</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            onClick={onBackHome}
            className="bg-[#1976D2] hover:bg-[#1565C0] px-8"
          >
            العودة للرئيسية
          </Button>
          <Button 
            variant="outline"
            onClick={() => window.print()}
            className="px-8"
          >
            طباعة التفاصيل
          </Button>
        </div>
      </div>
    </div>
  );
}
