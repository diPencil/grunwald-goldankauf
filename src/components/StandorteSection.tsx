import { MapPin, Building2 } from 'lucide-react';

export default function StandorteSection() {
  const locations = [
    {
      title: 'München',
      areas: ['Altstadt', 'Sendling', 'Bogenhausen', 'Schwabing', 'Haidhausen', 'Maxvorstadt'],
    },
    {
      title: 'Grünwald',
      areas: ['Zentrum', 'Straßlach', 'Pullach', 'Solln', 'Thalkirchen', 'Forstenried'],
    },
    {
      title: 'Umgebung',
      areas: ['Starnberg', 'Garmisch', 'Rosenheim', 'Wolfratshausen', 'Fürstenfeldbruck', 'Dachau'],
    },
  ];

  return (
    <section id="standorte" className="py-20 bg-gradient-to-br from-[#0b0e0c] to-[#123025]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Unsere <span className="text-gradient-gold">Standorte</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Besuchen Sie uns in Grünwald oder nutzen Sie unseren diskreten Online-Service
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {locations.map((location, index) => (
            <div
              key={index}
              className="group home-surface-card rounded-2xl p-8 border border-[rgba(47,191,113,0.18)] hover:border-[rgba(47,191,113,0.36)] transition-all hover:shadow-gold transform hover:-translate-y-2"
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                  <MapPin className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <h3 className="text-2xl font-bold text-[#D4AF37]">{location.title}</h3>
              </div>
              <ul className="space-y-3">
                {location.areas.map((area, areaIndex) => (
                  <li key={areaIndex} className="flex items-center text-gray-300">
                    <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full mr-3"></div>
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          <div className="home-surface-card rounded-2xl p-8 border border-[rgba(47,191,113,0.18)] flex flex-col">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center mr-4">
                <Building2 className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <h3 className="text-2xl font-bold text-[#D4AF37]">Hauptsitz Grünwald</h3>
            </div>
            <div className="space-y-3 text-gray-300 mb-6">
              <p className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5 text-[#D4AF37]" />
                <span>Grünwald, München, Deutschland</span>
              </p>
            </div>
            <p className="text-gray-400 leading-relaxed flex-grow">
              Unser Hauptsitz befindet sich im Herzen von Grünwald, einem der exklusivsten Stadtteile Münchens.
              Wir bieten Ihnen einen diskreten und komfortablen Rahmen für die Bewertung Ihrer Wertgegenstände.
            </p>
          </div>

          <a 
            href="https://www.google.com/maps/dir//Marktpl.+11,+82031+Gr%C3%BCnwald,+%D8%A3%D9%84%D9%85%D8%A7%D9%86%D9%8A%D8%A7%E2%80%AD/@48.0399201,11.5921924,12z/data=!3m1!4b1!4m8!4m7!1m0!1m5!1m1!1s0x479ddd001137a927:0x3205b0d0e3f6c!2m2!1d11.5221527!2d48.0399414?hl=ar-MA&entry=ttu&g_ep=EgoyMDI1MDUwMy4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="block home-surface-card rounded-2xl border border-[rgba(47,191,113,0.18)] shadow-gold hover:border-[rgba(47,191,113,0.36)] hover:shadow-gold-lg transition-all transform hover:scale-105 group flex flex-col"
          >
            <div className="flex-1 bg-[#0b0e0c] flex items-center justify-center relative overflow-hidden rounded-2xl">
              <div className="absolute inset-0">
                <iframe 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }}
                  loading="lazy"
                  src="https://maps.google.com/maps?q=Marktplatz%2011,%2082031%20Gr%C3%BCnwald,%20Deutschland&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full object-cover pointer-events-none opacity-70 filter grayscale"
                ></iframe>
                <div className="absolute inset-0 bg-gradient-to-t from-[#123025]/90 via-[#123025]/40 to-transparent pointer-events-none"></div>
              </div>
              <div className="relative text-center p-8">
                <MapPin className="w-16 h-16 text-[#D4AF37] mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                <p className="text-gray-300 text-lg group-hover:text-white transition-colors">Google Maps</p>
                <p className="text-gray-500 text-sm mt-2 group-hover:text-gray-300 transition-colors">Grünwald, München</p>
                <p className="text-[#D4AF37] text-xs mt-2 opacity-0 group-hover:opacity-100 transition-opacity">Klicken Sie hier für Wegbeschreibung</p>
              </div>
            </div>
          </a>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block home-surface-card rounded-2xl p-8 border border-[rgba(47,191,113,0.18)]">
            <p className="text-gray-300 text-lg mb-4">
              Können Sie uns nicht persönlich besuchen?
            </p>
            <p className="text-[#D4AF37] font-semibold mb-6">
              Nutzen Sie unseren sicheren Online-Bewertungsservice
            </p>
            <a
              href="#kontakt"
              className="inline-block px-8 py-4 text-lg font-semibold rounded-lg btn-primary-home"
            >
              Online-Bewertung starten
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
