import { useState } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./components/HomePage";
import { FlightResultsPage } from "./components/FlightResultsPage";
import { BookingFormPage, BookingData } from "./components/BookingFormPage";
import { ConfirmationPage } from "./components/ConfirmationPage";
import { AboutContactPage } from "./components/AboutContactPage";
import { Flight } from "./components/FlightCard";

type Page = "home" | "results" | "booking" | "confirmation" | "about";

// Mock flight data generator
const generateFlights = (origin: string, destination: string, date: string): Flight[] => {
  const originData: Record<string, { name: string, code: string }> = {
    damascus: { name: "دمشق", code: "DAM" },
    aleppo: { name: "حلب", code: "ALP" },
    lattakia: { name: "اللاذقية", code: "LTK" },
    qamishli: { name: "القامشلي", code: "KAC" },
  };

  const destinationData: Record<string, { name: string, code: string, airlines: string[] }> = {
    riyadh: { name: "الرياض", code: "RUH", airlines: ["الخطوط السعودية", "فلاي دبي", "الخطوط السورية"] },
    istanbul: { name: "إسطنبول", code: "IST", airlines: ["الخطوط التركية", "بيغاسوس", "الخطوط السورية"] },
    beirut: { name: "بيروت", code: "BEY", airlines: ["الخطوط اللبنانية", "الخطوط السورية"] },
    cairo: { name: "القاهرة", code: "CAI", airlines: ["مصر ��لطيران", "الخطوط السورية"] },
    amman: { name: "عمان", code: "AMM", airlines: ["الملكية الأردنية", "الخطوط السورية"] },
    dubai: { name: "دبي", code: "DXB", airlines: ["طيران الإمارات", "فلاي دبي", "الخطوط السورية"] },
    doha: { name: "الدوحة", code: "DOH", airlines: ["القطرية", "الخطوط السورية"] },
    kuwait: { name: "الكويت", code: "KWI", airlines: ["الخطوط الكويتية", "الخطوط السورية"] },
  };

  const orig = originData[origin];
  const dest = destinationData[destination];
  if (!orig || !dest) return [];

  const flights: Flight[] = [];
  
  // Adjust base price based on origin city
  const cityMultiplier: Record<string, number> = {
    damascus: 1.0,
    aleppo: 1.1,
    lattakia: 1.15,
    qamishli: 1.2,
  };
  
  const basePrice: Record<string, number> = {
    riyadh: 1250000,
    istanbul: 950000,
    beirut: 450000,
    cairo: 780000,
    amman: 650000,
    dubai: 1350000,
    doha: 1450000,
    kuwait: 1100000,
  };

  dest.airlines.forEach((airline, index) => {
    const priceMultiplier = cityMultiplier[origin] || 1.0;
    
    // Morning flight - direct
    flights.push({
      id: `${origin}-${destination}-${index}-1`,
      airline,
      from: orig.name,
      to: dest.name,
      departureTime: "10:00 ص",
      arrivalTime: index === 0 ? "2:00 م" : "2:30 م",
      duration: index === 0 ? "4 ساعات" : "4.5 ساعة",
      stops: 0,
      price: Math.round((basePrice[destination] + (index * 50000)) * priceMultiplier),
      currency: "ل.س",
      date: new Date(date).toLocaleDateString('ar-SY'),
    });

    // Afternoon flight - with transit for some
    if (index < 2) {
      flights.push({
        id: `${origin}-${destination}-${index}-2`,
        airline,
        from: orig.name,
        to: dest.name,
        departureTime: "4:00 م",
        arrivalTime: "11:00 م",
        duration: "7 ساعات",
        stops: 1,
        stopLocation: destination === "riyadh" || destination === "dubai" ? "بيروت" : "عمان",
        price: Math.round((basePrice[destination] - 100000 + (index * 30000)) * priceMultiplier),
        currency: "ل.س",
        date: new Date(date).toLocaleDateString('ar-SY'),
      });
    }

    // Evening flight - direct
    if (index === 0) {
      flights.push({
        id: `${origin}-${destination}-${index}-3`,
        airline,
        from: orig.name,
        to: dest.name,
        departureTime: "9:00 م",
        arrivalTime: "1:00 ص",
        duration: "4 ساعات",
        stops: 0,
        price: Math.round((basePrice[destination] + 80000) * priceMultiplier),
        currency: "ل.س",
        date: new Date(date).toLocaleDateString('ar-SY'),
      });
    }
  });

  return flights;
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [searchParams, setSearchParams] = useState({
    origin: "",
    destination: "",
    date: "",
    passengers: 1,
  });
  const [flights, setFlights] = useState<Flight[]>([]);
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);
  const [bookingData, setBookingData] = useState<BookingData | null>(null);

  const handleSearch = (origin: string, destination: string, date: string, passengers: number) => {
    setSearchParams({ origin, destination, date, passengers });
    const generatedFlights = generateFlights(origin, destination, date);
    setFlights(generatedFlights);
    setCurrentPage("results");
  };

  const handleBookFlight = (flight: Flight) => {
    setSelectedFlight(flight);
    setCurrentPage("booking");
  };

  const handleSubmitBooking = (data: BookingData) => {
    setBookingData(data);
    setCurrentPage("confirmation");
  };

  const handleBackHome = () => {
    setCurrentPage("home");
    setSearchParams({ origin: "", destination: "", date: "", passengers: 1 });
    setFlights([]);
    setSelectedFlight(null);
    setBookingData(null);
  };

  const handleNavigate = (page: string) => {
    if (page === "home") {
      handleBackHome();
    } else if (page === "about") {
      setCurrentPage("about");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onNavigate={handleNavigate} currentPage={currentPage} />
      
      <main className="flex-1">
        {currentPage === "home" && <HomePage onSearch={handleSearch} />}
        
        {currentPage === "results" && (
          <FlightResultsPage
            origin={searchParams.origin}
            destination={searchParams.destination}
            date={searchParams.date}
            passengers={searchParams.passengers}
            flights={flights}
            onBook={handleBookFlight}
            onBack={handleBackHome}
          />
        )}
        
        {currentPage === "booking" && selectedFlight && (
          <BookingFormPage
            flight={selectedFlight}
            passengers={searchParams.passengers}
            onSubmit={handleSubmitBooking}
            onBack={() => setCurrentPage("results")}
          />
        )}
        
        {currentPage === "confirmation" && selectedFlight && bookingData && (
          <ConfirmationPage
            flight={selectedFlight}
            bookingData={bookingData}
            onBackHome={handleBackHome}
          />
        )}
        
        {currentPage === "about" && <AboutContactPage />}
      </main>
      
      <Footer />
    </div>
  );
}
