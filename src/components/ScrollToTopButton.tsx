import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`fixed bottom-24 left-4 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(47,191,113,0.18)] bg-[#0b0e0c]/70 text-[#9be7c0] shadow-lg shadow-black/25 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(47,191,113,0.4)] hover:bg-[#123025]/80 hover:text-[#2fbf71] ${
        isVisible ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}