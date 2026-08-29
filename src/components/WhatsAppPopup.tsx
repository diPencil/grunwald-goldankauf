import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import WhatsAppBrandIcon from './WhatsAppBrandIcon';

export default function WhatsAppPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [isBubbleHidden, setIsBubbleHidden] = useState(false);

  const handleWhatsAppClick = () => {
    window.open('https://api.whatsapp.com/send?phone=4915901676009', '_blank');
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // Auto-show bubble every 10 seconds when hidden
  useEffect(() => {
    if (isBubbleHidden) {
      const timer = setTimeout(() => {
        setIsBubbleHidden(false);
      }, 10000); // 10 seconds

      return () => clearTimeout(timer);
    }
  }, [isBubbleHidden]);

  if (!isOpen) {
    return (
      <div className="fixed bottom-20 right-4 z-50 flex items-center space-x-2 md:bottom-6 md:right-6">
        {/* Text Bubble - only show if not hidden */}
        {!isBubbleHidden && (
          <div className="bg-white rounded-lg px-4 py-2 shadow-lg flex-shrink-0 relative">
            <button
              onClick={() => setIsBubbleHidden(true)}
              className="absolute -top-2 -right-2 w-6 h-6 bg-gray-400 hover:bg-gray-500 rounded-full flex items-center justify-center transition-colors"
              aria-label="Close"
            >
              <X className="w-3 h-3 text-white" />
            </button>
            <p className="text-sm text-gray-600">Haben Sie Frage?</p>
            <p className="text-base font-semibold text-gray-800">Chatten Sie mit uns</p>
          </div>
        )}
        {/* WhatsApp Button - always visible */}
        <button
          onClick={() => setIsOpen(true)}
          className="group flex items-center justify-center w-14 h-14 bg-[var(--home-primary)] rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-110"
          aria-label="WhatsApp Chat"
        >
          <WhatsAppBrandIcon className="w-7 h-7 text-white" />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-sm w-full shadow-2xl relative">
        {/* Close Button - Outside popup */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute -right-3 -top-3 w-8 h-8 bg-[var(--home-primary)] rounded-full flex items-center justify-center shadow-lg hover:bg-[var(--home-primary-hover)] transition-colors z-10"
        >
          <X className="w-4 h-4 text-white" />
        </button>
        {/* Header - Green Section */}
        <div className="bg-[var(--home-primary)] rounded-t-2xl p-6 text-white">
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
            onClick={handleWhatsAppClick}
            className="w-full flex items-center p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center flex-1">
                  <div className="w-12 h-12 bg-[var(--home-primary)] rounded-full flex items-center justify-center mr-4">
                <WhatsAppBrandIcon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-left">
                <div className="font-semibold text-gray-900">GRÜNWALD GOLDANKAUF</div>
                <div className="text-sm text-gray-500">Sprechen Sie jetzt mit uns</div>
              </div>
              <WhatsAppBrandIcon className="w-5 h-5 text-[var(--home-primary)]" />
            </div>
          </button>
        </div>

      </div>
    </div>
  );
}
