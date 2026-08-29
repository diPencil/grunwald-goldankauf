import { Star, Quote } from 'lucide-react';

export default function BewertungenSection() {
  const reviews = [
    {
      name: 'Maria Schmidt',
      rating: 5,
      text: 'Sehr professionelle Beratung und faire Preise. Die Bewertung meiner Goldringe erfolgte transparent und ich erhielt sofort eine Barauszahlung. Absolut empfehlenswert!',
      date: 'vor 2 Wochen',
    },
    {
      name: 'Thomas Müller',
      rating: 5,
      text: 'Meine Rolex wurde kompetent begutachtet. Das Team ist sehr freundlich und die Abwicklung war diskret und unkompliziert. Faire Preise nach Marktwert!',
      date: 'vor 1 Monat',
    },
    {
      name: 'Sophie Weber',
      rating: 5,
      text: 'Ich habe meinen Verlobungsring und weitere Diamanten verkauft. Die Bewertung war ausführlich und professionell. Ich fühlte mich sehr gut beraten und würde jederzeit wiederkommen.',
      date: 'vor 3 Wochen',
    },
    {
      name: 'Alexander Klein',
      rating: 5,
      text: 'Top Service! Schnelle Abwicklung, transparente Bewertung und faire Auszahlung. Das Team nimmt sich Zeit für jeden Kunden. Sehr vertrauenswürdig!',
      date: 'vor 1 Woche',
    },
  ];

  return (
    <section 
      id="bewertungen" 
      className="py-20 relative overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: 'url(/bewertung.jpg)' }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#123025]/80 to-[#0b0e0c]/90" />
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#D4AF37] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#D4AF37] rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-flex items-center space-x-2 mb-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-8 h-8 text-[#D4AF37] fill-current" />
              ))}
            </div>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Top Bewertung –<br />
            <span className="text-gradient-gold">Vertrauen durch Erfahrung</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Über 10 Jahre Erfahrung im Edelmetallankauf
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="group bg-[#0b0e0c]/50 backdrop-blur-sm rounded-2xl p-8 border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-all hover:shadow-gold transform hover:-translate-y-1"
            >
              <Quote className="w-10 h-10 text-[#D4AF37] opacity-50 mb-4" />

              <div className="flex mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-[#D4AF37] fill-current" />
                ))}
              </div>

              <p className="text-gray-300 text-lg leading-relaxed mb-6 italic">
                "{review.text}"
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-[#D4AF37]/20">
                <div>
                  <p className="text-white font-semibold">{review.name}</p>
                  <p className="text-gray-500 text-sm">Google Rezension</p>
                </div>
                <p className="text-gray-500 text-sm">{review.date}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 bg-[#0b0e0c]/50 backdrop-blur-sm rounded-2xl p-8 border border-[#D4AF37]/20">
            <div className="text-center sm:border-r sm:border-[#D4AF37]/20 sm:pr-8">
              <p className="text-5xl font-bold text-[#D4AF37] mb-2">4.9</p>
              <div className="flex mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-[#D4AF37] fill-current" />
                ))}
              </div>
              <p className="text-gray-400 text-sm">Durchschnittsbewertung</p>
            </div>
            <div className="text-center sm:border-r sm:border-[#D4AF37]/20 sm:pr-8">
              <p className="text-5xl font-bold text-[#D4AF37] mb-2">500+</p>
              <p className="text-gray-400">Bewertungen</p>
            </div>
            <div className="text-center">
              <p className="text-5xl font-bold text-[#D4AF37] mb-2">10+</p>
              <p className="text-gray-400">Jahre Erfahrung</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
