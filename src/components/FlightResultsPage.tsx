import { useState } from "react";
import { FlightCard, Flight } from "./FlightCard";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ArrowRight, SlidersHorizontal } from "lucide-react";
import { Badge } from "./ui/badge";

interface FlightResultsPageProps {
  origin: string;
  destination: string;
  date: string;
  passengers: number;
  flights: Flight[];
  onBook: (flight: Flight) => void;
  onBack: () => void;
}

export function FlightResultsPage({ 
  origin,
  destination, 
  date, 
  passengers, 
  flights, 
  onBook,
  onBack 
}: FlightResultsPageProps) {
  const [sortBy, setSortBy] = useState("price");

  const originNames: Record<string, string> = {
    damascus: "دمشق",
    aleppo: "حلب",
    lattakia: "اللاذقية",
    qamishli: "القامشلي",
  };

  const destinationNames: Record<string, string> = {
    riyadh: "الرياض",
    istanbul: "إسطنبول",
    beirut: "بيروت",
    cairo: "القاهرة",
    amman: "عمان",
    dubai: "دبي",
    doha: "الدوحة",
    kuwait: "الكويت",
  };

  const sortedFlights = [...flights].sort((a, b) => {
    if (sortBy === "price") {
      return a.price - b.price;
    } else if (sortBy === "duration") {
      const aDuration = parseInt(a.duration);
      const bDuration = parseInt(b.duration);
      return aDuration - bDuration;
    } else if (sortBy === "direct") {
      return a.stops - b.stops;
    }
    return 0;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="mb-4 pr-0"
        >
          <ArrowRight className="ml-2 w-4 h-4" />
          العودة للبحث
        </Button>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-[#1976D2] mb-2">
              الرحلات المتاحة من {originNames[origin]} إلى {destinationNames[destination]}
            </h1>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">
                تاريخ المغادرة: {new Date(date).toLocaleDateString('ar-SY')}
              </Badge>
              <Badge variant="secondary">
                عدد الركاب: {passengers}
              </Badge>
              <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                {sortedFlights.length} رحلة متاحة
              </Badge>
            </div>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-muted-foreground" />
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="price">الأرخص</SelectItem>
                <SelectItem value="duration">الأسرع</SelectItem>
                <SelectItem value="direct">الرحلات المباشرة</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Flights List */}
      <div className="space-y-4">
        {sortedFlights.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground">
              لا توجد رحلات متاحة لهذا التاريخ. يرجى المحاولة بتاريخ آخر أو الاتصال بنا.
            </p>
          </div>
        ) : (
          sortedFlights.map((flight) => (
            <FlightCard key={flight.id} flight={flight} onBook={onBook} />
          ))
        )}
      </div>

      {/* Contact CTA */}
      <div className="mt-12 bg-[#FDF9F3] border border-[#D4AF37]/20 rounded-lg p-6 text-center">
        <h3 className="text-[#1976D2] mb-2">لم تجد الرحلة المناسبة؟</h3>
        <p className="text-muted-foreground mb-4">
          اتصل بنا مباشرة وسنساعدك في إيجاد أفضل خيار لرحلتك
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="tel:+963112345678">
            <Button className="bg-[#1976D2] hover:bg-[#1565C0]">
              اتصل بنا: +963 11 234 5678
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
