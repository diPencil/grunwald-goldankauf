import { Gem, Crown, Watch, Sparkles, Star, Award } from 'lucide-react';

export default function ProdukteSection() {
  const productCategories = [
    {
      icon: Gem,
      title: 'Gold & Edelmetalle',
      description: 'Gold, Silber, Platin und andere Edelmetalle',
      items: ['Goldbarren', 'Goldmünzen', 'Silberbarren', 'Platinringe', 'Palladium'],
      features: ['Tageskurs', 'Sofortige Auszahlung', 'Zertifizierte Echtheit']
    },
    {
      icon: Crown,
      title: 'Luxusuhren',
      description: 'Exklusive Uhren führender Marken',
      items: ['Rolex', 'Patek Philippe', 'Audemars Piguet', 'Cartier', 'Omega', 'IWC'],
      features: ['Echtheitsprüfung', 'Professionelle Bewertung', 'Faire Preise']
    },
    {
      icon: Sparkles,
      title: 'Schmuck & Diamanten',
      description: 'Edelsteine und hochwertiger Schmuck',
      items: ['Diamanten', 'Smaragde', 'Rubine', 'Saphire', 'Perlen', 'Antiker Schmuck'],
      features: ['GIA-Zertifikate', 'Fachkundige Bewertung', 'Marktpreise']
    }
  ];

  const services = [
    {
      icon: Star,
      title: 'Kostenlose Bewertung',
      description: 'Professionelle Einschätzung ohne Verpflichtungen'
    },
    {
      icon: Award,
      title: 'Zertifizierte Experten',
      description: 'Geprüfte Fachkräfte mit langjähriger Erfahrung'
    },
    {
      icon: Watch,
      title: 'Sofortige Auszahlung',
      description: 'Bar oder Überweisung nach Einigung'
    }
  ];

  return (
    <section id="produkte" className="py-20 bg-gradient-to-br from-[#0b0e0c] to-[#123025]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Unsere <span className="text-gradient-gold">Produkte</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Wir kaufen und verkaufen hochwertige Edelmetalle, Luxusuhren und Schmuck
          </p>
        </div>

        {/* Product Categories */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {productCategories.map((category, index) => (
            <div
              key={index}
              className="group home-surface-card rounded-2xl p-8 border border-[rgba(47,191,113,0.18)] hover:border-[rgba(47,191,113,0.36)] transition-all hover:shadow-gold transform hover:-translate-y-2"
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-gold rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                  <category.icon className="w-8 h-8 text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#D4AF37] mb-2">{category.title}</h3>
                  <p className="text-gray-400">{category.description}</p>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-lg font-semibold text-white mb-3">Beliebte Artikel:</h4>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item, itemIndex) => (
                    <span
                      key={itemIndex}
                      className="px-3 py-1 bg-[rgba(47,191,113,0.08)] text-[#9be7c0] rounded-full text-sm border border-[rgba(47,191,113,0.18)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-white mb-3">Unsere Leistungen:</h4>
                <ul className="space-y-2">
                  {category.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-300">
                      <div className="w-2 h-2 bg-[#D4AF37] rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Services */}
        <div className="home-surface-card rounded-3xl p-8 border border-[rgba(47,191,113,0.18)]">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-[#D4AF37] mb-4">
              Warum bei uns verkaufen?
            </h3>
            <p className="text-gray-300 text-lg">
              Vertrauen Sie auf unsere Expertise und faire Preise
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-gradient-gold rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <service.icon className="w-10 h-10 text-[#D4AF37]" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{service.title}</h4>
                <p className="text-gray-300">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#kontakt"
              className="inline-block px-8 py-4 text-lg font-semibold rounded-lg btn-primary-home border-2 border-[#2fbf71] hover:border-[#9be7c0]"
          >
            Jetzt bewerten lassen
          </a>
        </div>
      </div>
    </section>
  );
}



