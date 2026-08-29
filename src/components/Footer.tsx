import { Facebook, Instagram, Youtube, CreditCard, Gem } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const footerLinks = {
    rechtliches: [
      { label: 'Impressum', href: '/impressum', isRouterLink: true },
      { label: 'Datenschutz', href: '/datenschutz', isRouterLink: true },
      { label: 'AGB', href: '/agb', isRouterLink: true },
    ],
    service: [
      { label: 'FAQ', href: '/#faq' },
      { label: 'Kontakt', href: '/#kontakt' },
      { label: 'Standorte', href: '/#standorte' },
    ],
    ankauf: [
      { label: 'Goldankauf', href: '/#goldankauf' },
      { label: 'Luxusuhren', href: '/#luxusuhren' },
      { label: 'Schmuck & Diamanten', href: '/#schmuck' },
    ],
  };

  return (
    <footer className="bg-[#0b0e0c] border-t border-[rgba(47,191,113,0.18)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center h-10 mb-4">
              <img src="/goldhaus-logo.png" alt="GRÜNWALD GOLDANKAUF" className="h-full w-auto object-contain" />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Vertrauen. Transparenz. Erfahrung.
            </p>
            <p className="text-gray-500 text-xs mb-6">
              Ihr exklusiver Partner für den Ankauf von Gold, Diamanten, Schmuck & Luxusuhren seit über 10 Jahren.
            </p>
            <div className="text-gray-400 text-sm space-y-4">
              <div>
                <strong className="text-white">Standort Grünwald:</strong><br />
                Marktplatz 11, 82031 Grünwald
              </div>
              <div>
                <strong className="text-white">Standort Fürstenfeldbruck (FFB):</strong><br />
                Hauptstraße 2A, 82256 Fürstenfeldbruck
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Rechtliches</h4>
            <ul className="space-y-2">
              {footerLinks.rechtliches.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-[#2fbf71] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Service</h4>
            <ul className="space-y-2">
              {footerLinks.service.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#2fbf71] transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Ankauf</h4>
            <ul className="space-y-2">
              {footerLinks.ankauf.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#2fbf71] transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[rgba(47,191,113,0.18)] pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center space-x-4">
              <a
                href="https://www.facebook.com/profile.php?id=61560698451186"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 home-surface-card rounded-full flex items-center justify-center hover:bg-[var(--home-primary)] hover:text-white transition-all group"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-[#9be7c0] group-hover:text-white" />
              </a>
              <a
                href="https://www.instagram.com/grunwald.goldankauf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 home-surface-card rounded-full flex items-center justify-center hover:bg-[var(--home-primary)] hover:text-white transition-all group"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-[#9be7c0] group-hover:text-white" />
              </a>
              <a
                href="https://www.youtube.com/@ajeelyahya2062"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 home-surface-card rounded-full flex items-center justify-center hover:bg-[var(--home-primary)] hover:text-white transition-all group"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5 text-[#9be7c0] group-hover:text-white" />
              </a>
              <a
                href="https://www.tiktok.com/@grunwaldgoldankauf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 home-surface-card rounded-full flex items-center justify-center hover:bg-[var(--home-primary)] hover:text-white transition-all group"
                aria-label="TikTok"
              >
                <svg className="w-5 h-5 text-[#9be7c0] group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
            </div>

            <div className="flex items-center space-x-3">
              <span className="text-gray-500 text-sm">Sichere Zahlung:</span>
              <div className="flex items-center h-8">
                <img src="/sichere-zahlung.png" alt="Sichere Zahlung" className="h-full w-auto object-contain" />
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-white/80 text-sm flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
              <span>© {new Date().getFullYear()} GRÜNWALD GOLDANKAUF. Alle Rechte vorbehalten.</span>
              <span className="text-white/40">|</span>
              <span className="text-white/70">Bereitgestellt von</span>
              <a
                href="https://dipencil.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center transition-opacity hover:opacity-80"
                aria-label="Pencil Studio"
              >
                <img
                  src="https://panel.dipencil.com/pencil-logo.png"
                  alt="Pencil Studio"
                  className="h-5 w-[96px] max-w-[110px] object-contain sm:h-6 sm:w-[104px]"
                  style={{ filter: 'grayscale(1) brightness(0) invert(1) opacity(0.95)' }}
                  loading="lazy"
                />
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
