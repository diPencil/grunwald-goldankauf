import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';
import WhatsAppBrandIcon from './WhatsAppBrandIcon';
import WhatsAppPopup from './WhatsAppPopup';
import emailjs from '@emailjs/browser';

export default function KontaktSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [showWhatsAppPopup, setShowWhatsAppPopup] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // إعداد EmailJS - استبدل هذه القيم بقيمك من EmailJS Dashboard
      const serviceId = 'service_your_id'; // Service ID من EmailJS
      const templateId = 'template_your_id'; // Template ID من EmailJS  
      const publicKey = 'your_public_key'; // Public Key من EmailJS

      // إرسال البريد الإلكتروني
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: 'service@mucgold.de'
        },
        publicKey
      );

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error sending email:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section 
      id="kontakt" 
      className="py-20 relative overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: 'url(/kontakt.jpg)' }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#0b0e0c]/90 to-[#123025]/90" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Kontakt & <span className="text-gradient-gold">Öffnungszeiten</span>
          </h2>
          <p className="text-xl text-gray-300">
            Wir freuen uns auf Ihre Nachricht
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
            <div className="home-surface-card rounded-2xl p-8 border border-[rgba(47,191,113,0.18)]">
              <h3 className="text-2xl font-bold text-[#D4AF37] mb-6">Kontaktinformationen</h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-white font-semibold mb-1">Standort Grünwald</p>
                      <a 
                        href="https://www.google.com/maps/dir//Marktpl.+11,+82031+Gr%C3%BCnwald,+%D8%A3%D9%84%D9%85%D8%A7%D9%86%D9%8A%D8%A7%E2%80%AD/@48.0399201,11.5921924,12z/data=!3m1!4b1!4m8!4m7!1m0!1m5!1m1!1s0x479ddd001137a927:0x3205b0d0e3f6c!2m2!1d11.5221527!2d48.0399414?hl=ar-MA&entry=ttu&g_ep=EgoyMDI1MDUwMy4wIKXMDSoASAFQAw%3D%3D"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-[#D4AF37] transition-colors block"
                      >
                        Marktplatz 11, 82031 Grünwald
                      </a>
                    </div>
                    <div>
                      <p className="text-white font-semibold mb-1">Standort Fürstenfeldbruck (FFB)</p>
                      <a 
                        href="https://www.google.com/maps/search/?api=1&query=Hauptstraße+2A,+82256+Fürstenfeldbruck"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-[#D4AF37] transition-colors block"
                      >
                        Hauptstraße 2A, 82256 Fürstenfeldbruck
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Phone className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-1">Telefon</p>
                    <a href="tel:+4915901676009" className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                      +49 1590 1676009
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Mail className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-1">E-Mail</p>
                    <a href="mailto:service@mucgold.de" className="text-gray-400 hover:text-[#D4AF37] transition-colors">
                      service@mucgold.de
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-gradient-gold rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-1">WhatsApp</p>
                    <a 
                      href="https://api.whatsapp.com/send?phone=4915901676009"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-[#D4AF37] transition-colors cursor-pointer"
                    >
                      Direkt chatten
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="home-surface-card rounded-2xl p-8 border border-[rgba(47,191,113,0.18)]">
              <div className="flex items-center mb-6">
                <Clock className="w-8 h-8 text-[#D4AF37] mr-3" />
                <h3 className="text-2xl font-bold text-[#D4AF37]">Öffnungszeiten</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-[#D4AF37]/10">
                  <span className="text-gray-300">Montag – Freitag</span>
                  <span className="text-white font-semibold">10:00 – 18:00</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-[#D4AF37]/10">
                  <span className="text-gray-300">Samstag</span>
                  <span className="text-white font-semibold">10:00 – 16:00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Sonntag</span>
                  <span className="text-gray-500">Geschlossen</span>
                </div>
              </div>
              <p className="text-gray-400 text-sm mt-6 italic">
                Termine außerhalb der Öffnungszeiten nach Vereinbarung möglich
              </p>
            </div>
          </div>

          <div className="flex flex-col">
            <form onSubmit={handleSubmit} className="home-surface-card rounded-2xl p-8 border border-[rgba(47,191,113,0.18)] flex-1">
              <h3 className="text-2xl font-bold text-[#D4AF37] mb-6">Senden Sie uns eine Nachricht</h3>

              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-300">
                  Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300">
                  Fehler beim Senden der Nachricht. Bitte versuchen Sie es erneut.
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-white font-medium mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Ihr vollständiger Name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-white font-medium mb-2">
                    E-Mail *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="ihre.email@beispiel.de"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-white font-medium mb-2">
                    Nachricht *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="form-input resize-none"
                    placeholder="Beschreiben Sie, was Sie verkaufen möchten..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center px-6 py-4 text-lg font-semibold rounded-lg btn-primary-home disabled:opacity-50 disabled:cursor-not-allowed border-2 border-[#2fbf71] hover:border-[#9be7c0]"
                >
                  {isSubmitting ? (
                    <>Wird gesendet...</>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Nachricht senden
                    </>
                  )}
                </button>

                <p className="text-gray-500 text-sm text-center">
                  Mit dem Absenden stimmen Sie unserer Datenschutzerklärung zu
                </p>
              </div>
            </form>

          </div>
        </div>
      </div>
      
      {showWhatsAppPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full shadow-2xl relative">
            {/* Close Button - Next to popup */}
            <button
              onClick={() => setShowWhatsAppPopup(false)}
              className="absolute -right-3 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-all z-10"
            >
              <X className="w-4 h-4 text-white" />
            </button>

            {/* Header - Green Section */}
            <div className="bg-green-500 rounded-t-2xl p-6 text-white">
              <div className="flex items-center mb-4">
                <WhatsAppBrandIcon className="w-8 h-8 mr-3 text-white" />
                <div>
                  <h3 className="text-lg font-bold">Eine Unterhaltung beginnen</h3>
                </div>
              </div>
              <p className="text-sm">
                Hallo! Klicke unten auf eines unserer Mitglieder, um auf <strong>WhatsApp</strong> zu chatten
              </p>
            </div>

            {/* Middle Section */}
            <div className="p-6">
              <p className="text-gray-500 text-sm">
                Das Team antwortet normalerweise innerhalb weniger Minuten.
              </p>
            </div>

            {/* Bottom Section - Clickable WhatsApp Contact */}
            <div className="p-6 pt-0">
              <button
                onClick={() => {
                  window.open('https://api.whatsapp.com/send?phone=4915901676009', '_blank');
                  setShowWhatsAppPopup(false);
                }}
                className="w-full flex items-center p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center flex-1">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mr-4">
                    <WhatsAppBrandIcon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold text-gray-900">GRÜNWALD GOLDANKAUF</div>
                    <div className="text-sm text-gray-500">Sprechen Sie jetzt mit uns</div>
                  </div>
                  <WhatsAppBrandIcon className="w-5 h-5 text-green-500" />
                </div>
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
