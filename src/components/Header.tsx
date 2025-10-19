import { Plane, Phone, Mail } from "lucide-react";

interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export function Header({ onNavigate, currentPage }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-border">
      {/* Top bar with contact info */}
      <div className="bg-[#1976D2] text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex gap-6">
            <a href="tel:+963112345678" className="flex items-center gap-2 hover:text-[#D4AF37] transition-colors">
              <Phone className="w-4 h-4" />
              <span>+963 11 234 5678</span>
            </a>
            <a href="mailto:booking@7jzli.sy" className="hidden md:flex items-center gap-2 hover:text-[#D4AF37] transition-colors">
              <Mail className="w-4 h-4" />
              <span>booking@7jzli.sy</span>
            </a>
          </div>
          <div className="text-sm">
            دمشق، شارع بغداد، عمارة 45
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <button 
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <div className="bg-[#1976D2] p-2 rounded-lg">
              <Plane className="w-6 h-6 text-white" />
            </div>
            <div className="text-right">
              <h1 className="text-[#1976D2] m-0">احجزلي</h1>
              <p className="text-xs text-muted-foreground m-0">مكتب السفر - دمشق</p>
            </div>
          </button>

          {/* Navigation */}
          <nav className="flex gap-6">
            <button
              onClick={() => onNavigate('home')}
              className={`transition-colors ${
                currentPage === 'home' 
                  ? 'text-[#1976D2]' 
                  : 'text-foreground hover:text-[#1976D2]'
              }`}
            >
              الرئيسية
            </button>
            <button
              onClick={() => onNavigate('about')}
              className={`transition-colors ${
                currentPage === 'about' 
                  ? 'text-[#1976D2]' 
                  : 'text-foreground hover:text-[#1976D2]'
              }`}
            >
              من نحن
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
