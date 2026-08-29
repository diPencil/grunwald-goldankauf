import { Gem, Heart, Sparkles, Crown, Watch, Award } from 'lucide-react';

export default function SchmuckSection() {
  const jewelryCategories = [
    {
      icon: Heart,
      title: 'Verlobungsringe',
      description: 'Solitaire & Halo',
    },
    {
      icon: Sparkles,
      title: 'Halsketten & Armbänder',
      description: 'Gold & Platin',
    },
    {
      icon: Gem,
      title: 'Edelsteine',
      description: 'Rubin, Smaragd, Saphir',
    },
    {
      icon: Crown,
      title: 'Goldschmuck',
      description: '18K / 21K',
    },
    {
      icon: Award,
      title: 'Silber & Platin',
      description: 'Hochwertige Legierungen',
    },
    {
      icon: Watch,
      title: 'Individuelles Design',
      description: 'Bespoke Stücke',
    },
  ];

  return (
    <section id="schmuck" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#0b0e0c] mb-6">
            Verkaufen Sie Ihre Diamanten &<br />
            <span className="text-gradient-gold">Schmuckstücke mit Vertrauen</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Bewertung durch GIA/HRD-zertifizierte Gemmologen – fair, diskret und transparent.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {jewelryCategories.map((category, index) => (
            <div
              key={index}
              className="group relative home-surface-dark rounded-2xl p-8 shadow-lg hover:shadow-gold-lg transition-all transform hover:-translate-y-2 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37] rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity"></div>

              <div className="relative">
                <div className="w-16 h-16 bg-gradient-gold rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-gold">
                  <category.icon className="w-8 h-8 text-[#D4AF37]" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                  {category.title}
                </h3>
                <p className="text-gray-400">{category.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-[#123025] to-[#0b0e0c] rounded-3xl p-8 sm:p-12 shadow-2xl">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center mb-6">
                <Gem className="w-16 h-16 text-[#D4AF37] mr-4" />
                <div>
                  <h2 className="text-2xl font-bold text-[#D4AF37]">GRÜNWALD GOLDANKAUF</h2>
                  <p className="text-sm text-gray-300">Ihr Experte für Edelmetalle</p>
                </div>
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">
                Professionelle Diamantenbewertung
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Unsere zertifizierten Experten bewerten jeden Diamanten nach den 4C-Kriterien:
                Carat, Cut, Color und Clarity. Sie erhalten eine transparente Einschätzung und ein
                faires Angebot basierend auf aktuellen Marktpreisen.
              </p>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-[#D4AF37] rounded-full mr-3"></div>
                  GIA & HRD zertifizierte Bewertung
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-[#D4AF37] rounded-full mr-3"></div>
                  Präzise Farbgrad- und Reinheitsanalyse
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-[#D4AF37] rounded-full mr-3"></div>
                  Marktgerechte Preisfindung
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-[#D4AF37] rounded-full mr-3"></div>
                  Diskrete und sichere Abwicklung
                </li>
              </ul>
            </div>
            <div className="relative">
              {/* Glow removed as per request */}
              <div className="relative rounded-2xl overflow-hidden border border-[#D4AF37]/30">
                <img
                  src="/store-image2.jpg"
                  alt="Store Interior"
                  className="w-full h-96 object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzMzIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPuS4reWbvemHj+WKoOi9veW3peS9nOWTjeW6lzwvdGV4dD48L3N2Zz4=';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center justify-end text-center p-8">
                  <h4 className="text-xl font-bold text-[#D4AF37] mb-4">
                    Kostenlose Erstbewertung
                  </h4>
                  <p className="text-white mb-6">
                    Vereinbaren Sie jetzt einen Termin oder nutzen Sie unsere Online-Bewertung
                  </p>
                </div>
              </div>
              <div className="p-6">
                  <a
                    href="https://www.google.com/maps/place/Gr%C3%BCnwald+Gold+Ankau%26verkauf/@48.1214207,11.4608974,12z/data=!3m1!5s0x479ddc12a8e9b8eb:0xa26f8bba0740755a!4m6!3m5!1s0x479ddd001137a927:0x3205b0d0e3f6c!8m2!3d48.0399414!4d11.5221527!16s%2Fg%2F11w3gnr_br?authuser=2&entry=tts&g_ep=EgoyMDI1MDUyMS4wIPu8ASoASAFQAw%3D%3D&skid=9239de23-b246-4377-86d5-835b89e8515a"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block w-full px-6 py-4 text-sm sm:text-lg font-semibold rounded-lg btn-primary-home text-center"
                  >
                    Kostenlose Schmuckbewertung starten
                  </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
