import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Plane, Clock, ArrowLeft } from "lucide-react";
import { Badge } from "./ui/badge";

export interface Flight {
  id: string;
  airline: string;
  airlineLogo?: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: number;
  stopLocation?: string;
  price: number;
  currency: string;
  date: string;
}

interface FlightCardProps {
  flight: Flight;
  onBook: (flight: Flight) => void;
}

export function FlightCard({ flight, onBook }: FlightCardProps) {
  return (
    <Card className="p-6 hover:shadow-lg transition-shadow border border-border">
      <div className="grid md:grid-cols-[2fr,1fr,1fr] gap-6 items-center">
        {/* Flight Details */}
        <div className="space-y-4">
          {/* Airline */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
              <Plane className="w-6 h-6 text-[#1976D2]" />
            </div>
            <div>
              <p className="m-0">{flight.airline}</p>
              <p className="text-sm text-muted-foreground m-0">{flight.date}</p>
            </div>
          </div>

          {/* Route */}
          <div className="flex items-center gap-4">
            <div className="text-center">
              <p className="text-muted-foreground text-sm m-0">{flight.from}</p>
              <p className="m-0">{flight.departureTime}</p>
            </div>

            <div className="flex-1 flex flex-col items-center">
              <div className="flex items-center gap-2 w-full">
                <div className="flex-1 border-t-2 border-[#1976D2]"></div>
                <Plane className="w-4 h-4 text-[#1976D2] rotate-180" />
                <div className="flex-1 border-t-2 border-[#1976D2]"></div>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{flight.duration}</span>
              </div>
            </div>

            <div className="text-center">
              <p className="text-muted-foreground text-sm m-0">{flight.to}</p>
              <p className="m-0">{flight.arrivalTime}</p>
            </div>
          </div>

          {/* Stops */}
          <div>
            {flight.stops === 0 ? (
              <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                رحلة مباشرة
              </Badge>
            ) : (
              <Badge variant="secondary">
                ترانزيت في {flight.stopLocation}
              </Badge>
            )}
          </div>
        </div>

        {/* Price */}
        <div className="text-center md:border-r border-border md:pr-6">
          <p className="text-sm text-muted-foreground m-0">السعر للشخص الواحد</p>
          <p className="text-[#1976D2] m-0 mt-2">{flight.price.toLocaleString()}</p>
          <p className="text-sm text-muted-foreground m-0">{flight.currency}</p>
        </div>

        {/* Action */}
        <div className="flex justify-center">
          <Button
            onClick={() => onBook(flight)}
            className="bg-[#D4AF37] hover:bg-[#C19B2A] text-black w-full md:w-auto px-8"
          >
            احجز هذه الرحلة
          </Button>
        </div>
      </div>
    </Card>
  );
}
