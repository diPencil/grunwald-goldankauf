import { Award, Shield, Heart, TrendingUp } from 'lucide-react';
// import storeImage from '../assets/store-image.jpg'; // قم بإلغاء التعليق بعد إضافة الصورة

export default function UeberUnsSection() {
  const values = [
    {
      icon: Shield,
      title: 'Diskretion',
      description: 'Vertrauliche und sichere Abwicklung aller Transaktionen',
    },
    {
      icon: Award,
      title: 'Expertise',
      description: 'Zertifizierte Experten mit langjähriger Erfahrung',
    },
    {
      icon: Heart,
      title: 'Vertrauen',
      description: 'Transparente Bewertung und faire Preisgestaltung',
    },
    {
      icon: TrendingUp,
      title: 'Marktwert',
      description: 'Preise basierend auf aktuellem Tageskurs',
    },
  ];

  const timeline = [
    { year: '2013', event: 'Gründung in Grünwald' },
    { year: '2016', event: 'Expansion nach München' },
    { year: '2019', event: 'GIA-Zertifizierung' },
    { year: '2023', event: 'Über 10.000 zufriedene Kunden' },
  ];

  return (
    <section id="ueber-uns" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative">
            <div className="absolute inset-0 bg-[var(--home-primary)] rounded-3xl blur-3xl opacity-20"></div>
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
              {/* صورة المتجر */}
              <img 
                src="/store-image.jpg" 
                alt="GRÜNWALD GOLDANKAUF Store Interior" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.log('Image failed to load:', e.currentTarget.src);
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling.style.display = 'flex';
                }}
              />
              <div className="w-full h-full bg-gradient-to-br from-[#0b0e0c] to-[#123025] flex items-center justify-center relative hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a]"></div>
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute top-4 left-4 w-8 h-8 bg-[var(--home-primary)] rounded-full"></div>
                  <div className="absolute top-8 right-8 w-6 h-6 bg-[var(--home-primary)] rounded-full"></div>
                  <div className="absolute bottom-8 left-8 w-4 h-4 bg-[var(--home-primary)] rounded-full"></div>
                  <div className="absolute bottom-4 right-4 w-6 h-6 bg-[var(--home-primary)] rounded-full"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-[var(--home-primary)] rounded-full"></div>
                </div>
                <Award className="w-32 h-32 text-[#D4AF37] opacity-50 relative z-10" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e0c] to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <p className="text-white text-lg font-semibold mb-2">
                  Seit über 10 Jahren Ihr Partner
                </p>
                <p className="text-gray-300">
                  für den professionellen Ankauf von Edelmetallen und Luxusgütern
                </p>
              </div>
            </div>
          </div>

          <div className="animate-slide-up">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#0b0e0c] mb-6">
              Über <span className="text-gradient-gold">GRÜNWALD GOLDANKAUF</span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              GRÜNWALD GOLDANKAUF steht für Diskretion, Transparenz und Fachkompetenz. Unser erfahrenes
              Team bietet faire Preise, persönliche Beratung und garantierte Echtheit bei jedem Ankauf.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Mit über einem Jahrzehnt Erfahrung im Edelmetallankauf haben wir uns als vertrauenswürdiger
              Partner in Grünwald und München etabliert. Unsere Experten sind GIA- und HRD-zertifiziert
              und bewerten jedes Stück mit höchster Präzision und Sorgfalt.
            </p>

            <div className="home-surface-dark rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-[#D4AF37] mb-6">Unsere Werte</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {values.map((value, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-gradient-gold rounded-lg flex items-center justify-center flex-shrink-0">
                      <value.icon className="w-5 h-5 text-[#D4AF37]" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">{value.title}</h4>
                      <p className="text-gray-400 text-sm">{value.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <a
              href="#kontakt"
              className="block mx-auto w-fit px-8 py-4 text-sm sm:text-lg font-semibold rounded-lg btn-primary-home border-2 border-[#2fbf71] hover:border-[#9be7c0] shadow-lg"
            >
              Mehr über uns erfahren
            </a>
          </div>
        </div>

        <div className="home-surface-dark rounded-3xl p-8 sm:p-12 shadow-2xl">
          <h3 className="text-3xl font-bold text-center text-[#D4AF37] mb-12">
            Unsere Geschichte
          </h3>
          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent transform -translate-y-1/2 hidden md:block"></div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {timeline.map((item, index) => (
                <div key={index} className="relative text-center group">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-gold rounded-full shadow-gold-lg mb-4 relative z-10 group-hover:scale-110 group-hover:shadow-gold transition-all duration-300">
                    <span className="text-[#D4AF37] text-xl font-bold group-hover:text-white transition-colors duration-300">{item.year}</span>
                  </div>
                  <p className="text-gray-300 font-medium group-hover:text-white transition-colors duration-300">{item.event}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
