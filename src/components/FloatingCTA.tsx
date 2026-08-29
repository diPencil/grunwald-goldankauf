import { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import WhatsAppPopup from './WhatsAppPopup';

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [isClosed, setIsClosed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500 && !isClosed) {
        setIsVisible(true);
      } else if (window.scrollY <= 500) {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isClosed]);

  if (!isVisible || isClosed) return null;

  return (
    <>

      <WhatsAppPopup />
    </>
  );
}
