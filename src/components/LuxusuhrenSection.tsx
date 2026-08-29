import { Watch, Shield, TrendingUp, CheckCircle } from 'lucide-react';

export default function LuxusuhrenSection() {
  const brands = [
    'Rolex',
    'Patek Philippe',
    'Audemars Piguet',
    'Cartier',
    'Omega',
    'IWC',
  ];

  const benefits = [
    'Kostenlose Bewertung',
    'Echtheitsprüfung durch zertifizierte Uhrmacher',
    'Sofortiges faires Angebot',
  ];

  return (
    <section 
      id="luxusuhren" 
      className="py-20 relative overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: 'url(/luxusuhren.jpg)' }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#0b0e0c]/90 to-[#123025]/90" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Ankauf von Luxusuhren<br />
              <span className="text-gradient-gold">in Grünwald & München</span>
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              Wir kaufen geprüfte Luxusuhren führender Marken wie Rolex, Patek Philippe, Audemars Piguet,
              Cartier und Omega. Jede Uhr wird auf Echtheit, Zustand und Marktwert geprüft.
            </p>

            <div className="home-surface-card rounded-2xl p-8 border border-[rgba(47,191,113,0.18)] mb-8">
              <h3 className="text-2xl font-bold text-[#D4AF37] mb-6 flex items-center">
                <Watch className="w-6 h-6 mr-3" />
                Warum eine Uhr bei uns verkaufen?
              </h3>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-[#D4AF37] mr-3 flex-shrink-0 mt-1" />
                    <span className="text-gray-300 text-lg">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#kontakt"
              className="inline-flex items-center px-8 py-4 text-lg font-semibold rounded-lg btn-primary-home border-2 border-[#2fbf71] hover:border-[#9be7c0]"
            >
              <Watch className="w-5 h-5 mr-2" />
              Jetzt Uhr bewerten lassen
            </a>
          </div>

          <div className="relative">
            {/* Glow removed as per request */}
            <div className="relative home-surface-dark rounded-3xl p-8 sm:p-12 shadow-2xl border border-[rgba(47,191,113,0.18)]">
              <div className="flex items-center justify-center mb-2">
                <img src="/og-image.png" alt="GRÜNWALD GOLDANKAUF" className="w-24 h-auto object-contain" />
              </div>
              <h3 className="text-2xl font-bold text-center text-[#D4AF37] mb-8">
                Ankauf führender Marken
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {brands.map((brand, index) => (
                  <div
                    key={index}
                    className="group home-surface-card rounded-xl p-6 border border-[rgba(47,191,113,0.18)] hover:border-[rgba(47,191,113,0.36)] transition-all hover:shadow-gold transform hover:scale-105"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-white font-semibold text-lg group-hover:text-[#D4AF37] transition-colors">
                        {brand}
                      </span>
                      <TrendingUp className="w-5 h-5 text-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 text-center">
                <p className="text-gray-400 text-sm">
                  und viele weitere Premium-Marken
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
