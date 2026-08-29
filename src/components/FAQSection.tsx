import { useState } from 'react';
import { ChevronDown, Watch, Shield } from 'lucide-react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [openCategory, setOpenCategory] = useState<'expertise' | 'service'>('expertise');

  const expertiseFAQs = [
    {
      question: 'Welche Luxusuhrenmarken kaufen Sie an?',
      answer: 'Wir kaufen alle führenden Luxusuhrenmarken an, darunter Rolex, Patek Philippe, Audemars Piguet, Omega, IWC, Cartier, Breitling, Tag Heuer und viele mehr. Jede Uhr wird von unseren zertifizierten Uhrmachern auf Echtheit und Zustand geprüft.',
    },
    {
      question: 'Wie wird der Wert meiner Uhr bestimmt?',
      answer: 'Der Wert wird anhand mehrerer Faktoren bestimmt: Marke, Modell, Zustand, Seltenheit, Markttrends und Verfügbarkeit von Original-Papieren und Box. Unsere Experten nutzen aktuelle Marktdaten und internationale Auktionsergebnisse für eine präzise Bewertung.',
    },
    {
      question: 'Was sind die 4C-Kriterien bei Diamanten?',
      answer: 'Die 4C stehen für Carat (Gewicht), Cut (Schliff), Color (Farbe) und Clarity (Reinheit). Diese Kriterien sind international anerkannt und bilden die Grundlage für die Bewertung von Diamanten. Unsere GIA-zertifizierten Experten bewerten jeden Diamanten nach diesen Standards.',
    },
    {
      question: 'Kaufen Sie auch beschädigten Schmuck?',
      answer: 'Ja, wir kaufen auch beschädigten oder defekten Schmuck. Der Wert basiert dann hauptsächlich auf dem Materialwert (Gold, Silber, Platin) und eventuell vorhandenen Edelsteinen. Auch Einzelteile oder unvollständige Sets werden fair bewertet.',
    },
    {
      question: 'Wie erkenne ich echtes Gold?',
      answer: 'Echtes Gold trägt eine Punzierung (z.B. 585, 750, 999) und hat ein hohes spezifisches Gewicht. Unsere Experten verwenden professionelle Prüfmethoden wie Röntgenfluoreszenzanalyse (XRF), Säuretests und elektronische Goldtester für eine sichere Authentifizierung.',
    },
    {
      question: 'Was bedeutet GIA-Zertifizierung?',
      answer: 'GIA (Gemological Institute of America) ist die weltweit führende Institution für Edelsteinbewertung. Eine GIA-Zertifizierung garantiert eine unabhängige, objektive Bewertung nach höchsten wissenschaftlichen Standards. Unsere Experten sind GIA-ausgebildet.',
    },
    {
      question: 'Welche Goldlegierungen kaufen Sie?',
      answer: 'Wir kaufen alle Goldlegierungen: 333 (8 Karat), 585 (14 Karat), 750 (18 Karat) und 999 (24 Karat/Feingold). Auch Weißgold, Roségold und spezielle Legierungen werden professionell bewertet und angekauft.',
    },
    {
      question: 'Wie wird der Zustand einer Uhr beurteilt?',
      answer: 'Wir prüfen das Gehäuse auf Kratzer und Dellen, das Uhrwerk auf Funktion und Ganggenauigkeit, das Zifferblatt auf Verfärbungen, die Lünette und Krone auf Abnutzung sowie die Authentizität aller Komponenten. Auch Service-Historie ist relevant.',
    },
    {
      question: 'Was ist der Unterschied zwischen Altgold und Schmuck?',
      answer: 'Altgold bezieht sich auf Gold, das primär nach Materialwert bewertet wird (z.B. beschädigte oder unmoderne Stücke). Schmuck hat oft einen Mehrwert durch Design, Marke, handwerkliche Arbeit oder historische Bedeutung, der zusätzlich zum Materialwert berücksichtigt wird.',
    },
    {
      question: 'Kaufen Sie auch Erbstücke und Vintage-Schmuck?',
      answer: 'Ja, Erbstücke und Vintage-Schmuck sind oft besonders wertvoll. Wir berücksichtigen neben dem Materialwert auch historische, kulturelle und künstlerische Aspekte. Art Deco, Jugendstil oder signierte Designerstücke erzielen oft Premiumpreise.',
    },
  ];

  const serviceFAQs = [
    {
      question: 'Wie läuft der Ankaufsprozess ab?',
      answer: 'Sie bringen Ihre Wertgegenstände zu uns oder nutzen unseren Online-Service. Unsere Experten bewerten Ihre Stücke kostenlos und unverbindlich. Sie erhalten ein transparentes Angebot. Bei Annahme erfolgt die Auszahlung sofort bar oder per Überweisung.',
    },
    {
      question: 'Ist die Bewertung wirklich kostenlos?',
      answer: 'Ja, die Bewertung ist zu 100% kostenlos und unverbindlich. Es entstehen keinerlei Kosten oder Verpflichtungen, unabhängig davon, ob Sie am Ende verkaufen oder nicht.',
    },
    {
      question: 'Wie schnell erhalte ich mein Geld?',
      answer: 'Bei Barauszahlung erhalten Sie Ihr Geld sofort vor Ort. Bei Überweisung erfolgt die Auszahlung in der Regel innerhalb von 24 Stunden nach Vertragsabschluss. Wir garantieren schnelle und zuverlässige Abwicklung.',
    },
    {
      question: 'Benötige ich einen Termin?',
      answer: 'Ein Termin ist nicht zwingend erforderlich. Wir empfehlen jedoch, vorab einen Termin zu vereinbaren, um Wartezeiten zu vermeiden und sicherzustellen, dass unsere Spezialisten ausreichend Zeit für eine gründliche Bewertung haben.',
    },
    {
      question: 'Ist der Verkauf diskret?',
      answer: 'Absolute Diskretion ist selbstverständlich. Alle Transaktionen werden vertraulich behandelt. Wir verfügen über separate Beratungsräume und garantieren höchste Datenschutzstandards gemäß DSGVO.',
    },
    {
      question: 'Was muss ich zum Verkauf mitbringen?',
      answer: 'Bringen Sie bitte einen gültigen Personalausweis oder Reisepass mit. Original-Papiere, Zertifikate, Boxen oder Kaufbelege sind hilfreich, aber nicht zwingend erforderlich. Auch ohne Dokumente können wir eine professionelle Bewertung durchführen.',
    },
    {
      question: 'Bieten Sie auch Online-Bewertung an?',
      answer: 'Ja, wir bieten einen sicheren Online-Bewertungsservice. Senden Sie uns Fotos und Informationen über unser Kontaktformular. Sie erhalten eine erste Einschätzung. Für die finale Bewertung und Auszahlung ist ein persönlicher Besuch oder versicherter Versand erforderlich.',
    },
    {
      question: 'Wie fair sind Ihre Preise?',
      answer: 'Wir orientieren uns am aktuellen Tageskurs für Edelmetalle und an internationalen Marktpreisen für Schmuck, Diamanten und Luxusuhren. Unsere Preise sind transparent nachvollziehbar und gehören zu den fairsten in der Region München.',
    },
    {
      question: 'Kann ich meine Meinung nach dem Verkauf ändern?',
      answer: 'Nach Vertragsabschluss und erfolgter Auszahlung ist der Verkauf bindend. Daher nehmen wir uns vor der Entscheidung ausreichend Zeit für Beratung und Erklärungen, damit Sie eine fundierte Entscheidung treffen können.',
    },
    {
      question: 'Gibt es einen Mindest- oder Höchstwert?',
      answer: 'Es gibt keinen Mindestwert. Wir bewerten jeden Gegenstand fair, ob Einzelstück oder große Sammlung. Für besonders wertvolle Kollektionen bieten wir diskrete Termine außerhalb der Geschäftszeiten an.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const currentFAQs = openCategory === 'expertise' ? expertiseFAQs : serviceFAQs;

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#0b0e0c] mb-6">
            Häufig gestellte <span className="text-gradient-gold">Fragen</span>
          </h2>
          <p className="text-xl text-gray-600">
            Alles, was Sie über den Verkauf Ihrer Wertgegenstände wissen müssen
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-[#0b0e0c] rounded-full p-1">
            <button
              onClick={() => {
                setOpenCategory('expertise');
                setOpenIndex(null);
              }}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                openCategory === 'expertise'
                  ? 'btn-primary-home shadow-gold-lg transform scale-105'
                  : 'btn-secondary-home text-white hover:text-[#2fbf71]'
              }`}
            >
              <Watch className="w-5 h-5" />
              <span className="font-bold">Luxusuhren & Fachwissen</span>
            </button>
            <button
              onClick={() => {
                setOpenCategory('service');
                setOpenIndex(null);
              }}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                openCategory === 'service'
                  ? 'btn-primary-home shadow-gold-lg transform scale-105'
                  : 'btn-secondary-home text-white hover:text-[#2fbf71]'
              }`}
            >
              <Shield className="w-5 h-5" />
              <span className="font-bold">Vertrauen, Kauf & Service</span>
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {currentFAQs.map((faq, index) => (
            <div
              key={index}
              className="home-surface-dark rounded-xl border border-[rgba(47,191,113,0.18)] hover:border-[rgba(47,191,113,0.36)] transition-all overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="text-lg font-semibold text-white pr-8">{faq.question}</span>
                <ChevronDown
                  className={`w-6 h-6 text-[#D4AF37] flex-shrink-0 transition-transform ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-6 text-gray-300 leading-relaxed border-t border-[#D4AF37]/10 pt-4">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Haben Sie weitere Fragen?</p>
          <a
            href="#kontakt"
            className="inline-block px-8 py-4 text-lg font-semibold rounded-lg btn-primary-home border-2 border-[#2fbf71] hover:border-[#9be7c0]"
          >
            Kontaktieren Sie uns
          </a>
        </div>
      </div>
    </section>
  );
}
