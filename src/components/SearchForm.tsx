import { useState } from "react";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Calendar, Users, MapPin } from "lucide-react";

interface SearchFormProps {
  onSearch: (origin: string, destination: string, date: string, passengers: number) => void;
}

export function SearchForm({ onSearch }: SearchFormProps) {
  const [origin, setOrigin] = useState("damascus");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState("1");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (origin && destination && date) {
      onSearch(origin, destination, date, parseInt(passengers));
    }
  };

  const origins = [
    { value: "damascus", label: "دمشق", code: "DAM" },
    { value: "aleppo", label: "حلب", code: "ALP" },
    { value: "lattakia", label: "اللاذقية", code: "LTK" },
    { value: "qamishli", label: "القامشلي", code: "KAC" },
  ];

  const destinations = [
    { value: "riyadh", label: "الرياض", code: "RUH" },
    { value: "istanbul", label: "إسطنبول", code: "IST" },
    { value: "beirut", label: "بيروت", code: "BEY" },
    { value: "cairo", label: "القاهرة", code: "CAI" },
    { value: "amman", label: "عمان", code: "AMM" },
    { value: "dubai", label: "دبي", code: "DXB" },
    { value: "doha", label: "الدوحة", code: "DOH" },
    { value: "kuwait", label: "الكويت", code: "KWI" },
  ];

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-2xl shadow-lg">
      <div className="grid md:grid-cols-4 gap-4">
        {/* From (Origin) */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2 text-[#1976D2]">
            <MapPin className="w-4 h-4" />
            من
          </Label>
          <Select value={origin} onValueChange={setOrigin} required>
            <SelectTrigger className="h-11">
              <SelectValue placeholder="اختر مدينة المغادرة" />
            </SelectTrigger>
            <SelectContent>
              {origins.map((orig) => (
                <SelectItem key={orig.value} value={orig.value}>
                  {orig.label} ({orig.code})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* To (Destination) */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2 text-[#1976D2]">
            <MapPin className="w-4 h-4" />
            إلى
          </Label>
          <Select value={destination} onValueChange={setDestination} required>
            <SelectTrigger className="h-11">
              <SelectValue placeholder="اختر المدينة" />
            </SelectTrigger>
            <SelectContent>
              {destinations.map((dest) => (
                <SelectItem key={dest.value} value={dest.value}>
                  {dest.label} ({dest.code})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Date */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2 text-[#1976D2]">
            <Calendar className="w-4 h-4" />
            تاريخ المغادرة
          </Label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="flex h-11 w-full rounded-md border border-input bg-input-background px-3 py-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            required
          />
        </div>

        {/* Passengers */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2 text-[#1976D2]">
            <Users className="w-4 h-4" />
            عدد الركاب
          </Label>
          <Select value={passengers} onValueChange={setPassengers}>
            <SelectTrigger className="h-11">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                <SelectItem key={num} value={num.toString()}>
                  {num} {num === 1 ? "راكب" : num === 2 ? "راكبان" : "ركاب"}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-6">
        <Button 
          type="submit" 
          className="w-full md:w-auto px-12 bg-[#1976D2] hover:bg-[#1565C0] text-white h-12"
        >
          ابحث عن رحلات
        </Button>
      </div>
    </form>
  );
}
