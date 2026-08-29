import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, X, Phone, Gem, Home, Coins, Watch, Sparkles, Star, Users, MapPin, Camera, HelpCircle, MessageCircle } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const menuItems = [
    { label: 'Startseite', href: '#startseite', icon: Home },
    { label: 'Goldankauf', href: '#goldankauf', icon: Coins },
    { label: 'Luxusuhren', href: '#luxusuhren', icon: Watch },
    { label: 'Schmuck', href: '#schmuck', icon: Sparkles },
    { label: 'Produkte', href: '#produkte-gallery', icon: Star },
    { label: 'Bewertungen', href: '#bewertungen', icon: Star },
    { label: 'Über uns', href: '#ueber-uns', icon: Users },
    { label: 'Standorte', href: '#standorte', icon: MapPin },
    { label: 'Bildergalerie', href: '#gallery', icon: Camera },
    { label: 'FAQ', href: '#faq', icon: HelpCircle },
    { label: 'Kontakt', href: '#kontakt', icon: MessageCircle },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          (isScrolled || !isHomePage) ? 'bg-[#0b0e0c]/95 backdrop-blur-md shadow-lg shadow-[#1f7a4f]/15' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <a href="/#startseite" className="flex items-center h-14 md:h-16 group py-2">
              <img src="/goldhaus-logo.png" alt="GRÜNWALD GOLDANKAUF" className="w-[150px] md:w-[180px] h-full object-contain" />
            </a>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-1">
              <a
                href="/#startseite"
                className="px-4 py-2 text-sm font-medium text-[#9be7c0] hover:text-[#2fbf71] transition-colors"
              >
                Startseite
              </a>
              <a
                href="/#goldankauf"
                className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-[#2fbf71] transition-colors"
              >
                Goldankauf
              </a>
              <a
                href="/#luxusuhren"
                className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-[#2fbf71] transition-colors"
              >
                Luxusuhren
              </a>
              <a
                href="/#produkte-gallery"
                className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-[#2fbf71] transition-colors"
              >
                Produkte
              </a>
              <a
                href="/#gallery"
                className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-[#2fbf71] transition-colors"
              >
                Bildergalerie
              </a>
            </div>

            {/* Right Side */}
            <div className="flex items-center space-x-4">
              {/* Bewertung starten Button - Hidden on mobile */}
              <a
                href="/#kontakt"
                className="hidden lg:flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-lg btn-primary-home"
              >
                <Phone className="w-4 h-4" />
                <span>Bewertung starten</span>
              </a>

              {/* Hamburger Menu Button */}
              <button
                className="p-2 text-[#9be7c0] hover:text-[#2fbf71] transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Side Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div 
            className="flex-1 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
          />
          
          {/* Side Menu Panel */}
          <div className="w-80 bg-gradient-to-b from-[#0b0e0c] to-[#123025] border-l border-[#2fbf71]/25 shadow-2xl">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center h-12">
                  <img src="/goldhaus-logo.png" alt="GRÜNWALD GOLDANKAUF" className="w-[140px] h-full object-contain" />
                </div>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 text-[#9be7c0] hover:text-[#2fbf71] hover:bg-[#123025]/50 rounded-lg transition-all"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Menu Items */}
              <nav className="space-y-0.5">
                {menuItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="flex items-center space-x-3 px-3 py-1.5 text-sm font-medium text-gray-300 hover:text-[#2fbf71] hover:bg-[#123025]/50 rounded-lg transition-all group"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <div className="w-6 h-6 bg-gradient-to-br from-[#0f3d2e]/25 to-[#2fbf71]/20 rounded-lg flex items-center justify-center group-hover:from-[#0f3d2e]/40 group-hover:to-[#2fbf71]/30 transition-all">
                      <item.icon className="w-3.5 h-3.5 text-[#9be7c0] group-hover:text-[#2fbf71] transition-colors" />
                    </div>
                    <span>{item.label}</span>
                  </a>
                ))}
              </nav>

              {/* Bottom CTA */}
              <div className="mt-8 pt-6 border-t border-[#D4AF37]/20">
                <a
                  href="/#kontakt"
                  className="flex items-center justify-center space-x-2 w-full px-6 py-4 text-sm font-semibold rounded-xl btn-primary-home"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Phone className="w-4 h-4" />
                  <span>Bewertung starten</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
