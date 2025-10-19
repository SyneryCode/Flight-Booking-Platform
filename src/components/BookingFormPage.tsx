import { useState } from "react";
import { Flight } from "./FlightCard";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { ArrowRight, User, Phone, Mail, CreditCard } from "lucide-react";
import { Alert, AlertDescription } from "./ui/alert";

interface BookingFormPageProps {
  flight: Flight;
  passengers: number;
  onSubmit: (bookingData: BookingData) => void;
  onBack: () => void;
}

export interface BookingData {
  fullName: string;
  phone: string;
  email: string;
  passengers: PassengerData[];
}

export interface PassengerData {
  fullName: string;
  passportNumber: string;
  nationality: string;
}

export function BookingFormPage({ flight, passengers, onSubmit, onBack }: BookingFormPageProps) {
  const [contactInfo, setContactInfo] = useState({
    fullName: "",
    phone: "",
    email: "",
  });

  const [passengersData, setPassengersData] = useState<PassengerData[]>(
    Array.from({ length: passengers }, () => ({
      fullName: "",
      passportNumber: "",
      nationality: "سوري",
    }))
  );

  const handlePassengerChange = (index: number, field: keyof PassengerData, value: string) => {
    const newPassengers = [...passengersData];
    newPassengers[index] = { ...newPassengers[index], [field]: value };
    setPassengersData(newPassengers);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...contactInfo,
      passengers: passengersData,
    });
  };

  const totalPrice = flight.price * passengers;

  return (
    <div className="container mx-auto px-4 py-8">
      <Button 
        variant="ghost" 
        onClick={onBack}
        className="mb-6 pr-0"
      >
        <ArrowRight className="ml-2 w-4 h-4" />
        العودة للرحلات
      </Button>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2">
          <h1 className="text-[#1976D2] mb-6">تفاصيل الحجز</h1>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Contact Information */}
            <Card className="p-6">
              <h3 className="text-[#1976D2] mb-6 flex items-center gap-2">
                <User className="w-5 h-5" />
                معلومات الاتصال
              </h3>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="fullName">الاسم الكامل *</Label>
                  <Input
                    id="fullName"
                    value={contactInfo.fullName}
                    onChange={(e) => setContactInfo({ ...contactInfo, fullName: e.target.value })}
                    required
                    placeholder="محمد أحمد"
                  />
                </div>

                <div>
                  <Label htmlFor="phone">رقم الهاتف السوري *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={contactInfo.phone}
                    onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                    required
                    placeholder="+963 932 123 456"
                    pattern="(\+963|0)?9[0-9]{8}"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    مثال: +963 932 123 456 أو 0932 123 456
                  </p>
                </div>

                <div>
                  <Label htmlFor="email">البريد الإلكتروني *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={contactInfo.email}
                    onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                    required
                    placeholder="example@email.com"
                  />
                </div>
              </div>
            </Card>

            {/* Passengers Information */}
            <Card className="p-6">
              <h3 className="text-[#1976D2] mb-6 flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                معلومات الركاب
              </h3>

              <div className="space-y-6">
                {passengersData.map((passenger, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="mb-4">الراكب {index + 1}</h4>
                    
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor={`passenger-name-${index}`}>
                          الاسم الكامل (كما في جواز السفر) *
                        </Label>
                        <Input
                          id={`passenger-name-${index}`}
                          value={passenger.fullName}
                          onChange={(e) => handlePassengerChange(index, "fullName", e.target.value)}
                          required
                          placeholder="الاسم كاملاً"
                        />
                      </div>

                      <div>
                        <Label htmlFor={`passenger-passport-${index}`}>
                          رقم جواز السفر *
                        </Label>
                        <Input
                          id={`passenger-passport-${index}`}
                          value={passenger.passportNumber}
                          onChange={(e) => handlePassengerChange(index, "passportNumber", e.target.value)}
                          required
                          placeholder="N12345678"
                        />
                      </div>

                      <div>
                        <Label htmlFor={`passenger-nationality-${index}`}>
                          الجنسية *
                        </Label>
                        <Input
                          id={`passenger-nationality-${index}`}
                          value={passenger.nationality}
                          onChange={(e) => handlePassengerChange(index, "nationality", e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Important Note */}
            <Alert className="bg-[#FDF9F3] border-[#D4AF37]">
              <AlertDescription>
                <p className="m-0 mb-2">
                  ⚠️ <strong>ملاحظة هامة:</strong>
                </p>
                <ul className="mr-5 space-y-1">
                  <li>تأكد من صحة جميع المعلومات قبل الإرسال</li>
                  <li>سيتصل بك فريقنا خلال ساعة لتأكيد الحجز</li>
                  <li>الدفع يتم نقداً في مكتبنا بدمشق</li>
                </ul>
              </AlertDescription>
            </Alert>

            <Button 
              type="submit" 
              className="w-full bg-[#D4AF37] hover:bg-[#C19B2A] text-black h-12"
            >
              إرسال طلب الحجز
            </Button>
          </form>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-8">
            <Card className="p-6">
              <h3 className="text-[#1976D2] mb-6">ملخص الحجز</h3>

              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground m-0">الرحلة</p>
                  <p className="m-0">{flight.airline}</p>
                </div>

                <div className="h-px bg-border"></div>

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

                <div className="h-px bg-border"></div>

                <div>
                  <p className="text-sm text-muted-foreground m-0">عدد الركاب</p>
                  <p className="m-0">{passengers}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground m-0">سعر التذكرة الواحدة</p>
                  <p className="m-0">{flight.price.toLocaleString()} {flight.currency}</p>
                </div>

                <div className="h-px bg-border"></div>

                <div className="bg-[#1976D2]/5 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground m-0 mb-1">المجموع الكلي</p>
                  <p className="text-[#1976D2] m-0">{totalPrice.toLocaleString()} {flight.currency}</p>
                </div>
              </div>

              <Alert className="mt-6 bg-[#D4AF37]/10 border-[#D4AF37]">
                <AlertDescription className="text-sm">
                  الدفع يتم نقداً في مكتبنا بدمشق بعد تأكيد الحجز
                </AlertDescription>
              </Alert>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
