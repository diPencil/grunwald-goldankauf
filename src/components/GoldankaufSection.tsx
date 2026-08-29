import { Award, TrendingUp, Banknote, Clock, Search, Euro, CheckCircle } from 'lucide-react';

export default function GoldankaufSection() {
  const features = [
    {
      icon: Award,
      title: 'Persönliche & unverbindliche Bewertung',
      description: 'Lassen Sie Ihre Stücke kostenlos und diskret bewerten – online oder vor Ort.',
    },
    {
      icon: TrendingUp,
      title: 'Attraktives Kaufangebot erhalten',
      description: 'Wir bieten faire Preise nach aktuellem Tageskurs und Marktwert.',
    },
    {
      icon: Banknote,
      title: 'Sofortige Auszahlung',
      description: 'Nach Einigung erfolgt die Auszahlung bar oder per Überweisung.',
    },
  ];

  const timeline = [
    {
      icon: Search,
      title: 'Schmuck oder Gold mitbringen',
      description: 'Ohne Termin bei uns vorbeikommen',
    },
    {
      icon: Award,
      title: 'Bewertung durch Experten',
      description: 'Professionelle Analyse vor Ort',
    },
    {
      icon: Euro,
      title: 'Preis nach Tageskurs',
      description: 'Transparente Preisgestaltung',
    },
    {
      icon: CheckCircle,
      title: 'Auszahlung sofort vor Ort',
      description: 'Bar oder Überweisung',
    },
  ];

  return (
    <section id="goldankauf" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0b0e0c] mb-4">
            So verkaufen Sie Ihr Gold
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ein transparenter und fairer Prozess in drei einfachen Schritten
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 home-surface-dark rounded-2xl shadow-lg hover:shadow-gold-lg transition-all transform hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-gradient-gold rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-gold">
                <feature.icon className="w-8 h-8 text-[#D4AF37]" />
              </div>
              <h3 className="text-2xl font-bold text-[#D4AF37] mb-4">{feature.title}</h3>
              <p className="text-gray-300 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="home-surface-dark rounded-3xl p-8 sm:p-12 shadow-2xl">
          <div className="text-center mb-12">
            <h3 className="text-3xl sm:text-4xl font-bold text-[#D4AF37] mb-4">
              Tageskurs & Barauszahlung ohne Termin
            </h3>
            <p className="text-gray-300 text-lg">Ihr Weg zur sofortigen Auszahlung</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {timeline.map((step, index) => (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-gold rounded-full flex items-center justify-center shadow-gold-lg mb-4">
                      <step.icon className="w-10 h-10 text-[#D4AF37]" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#D4AF37] rounded-full flex items-center justify-center text-[#0b0e0c] font-bold text-sm">
                      {index + 1}
                    </div>
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">{step.title}</h4>
                  <p className="text-gray-400 text-sm">{step.description}</p>
                </div>
                {index < timeline.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-full h-0.5 bg-gradient-to-r from-[#D4AF37] to-transparent"></div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href="#kontakt"
              className="inline-block px-8 py-4 text-lg font-semibold rounded-lg btn-primary-home"
            >
              Jetzt Bewertung starten
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
