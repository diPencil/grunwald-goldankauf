import { Home, Coins, Watch, ShoppingBag, Camera } from 'lucide-react';
import { useState } from 'react';

export default function MobileBottomNav() {
  const [activeTab, setActiveTab] = useState('home');

  const navItems = [
    { id: 'gold', label: 'Goldankauf', icon: Coins, href: '#goldankauf' },
    { id: 'watches', label: 'Luxusuhren', icon: Watch, href: '#luxusuhren' },
    { id: 'home', label: 'Startseite', icon: Home, href: '#startseite' },
    { id: 'products', label: 'Produkte', icon: ShoppingBag, href: '#produkte-gallery' },
    { id: 'gallery', label: 'Bildergalerie', icon: Camera, href: '#gallery' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-t from-[#0b0e0c] to-[#123025] border-t border-[rgba(47,191,113,0.18)] shadow-2xl md:hidden">
      <div className="flex items-center justify-around py-1.5 px-2">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className={`flex flex-col items-center justify-center py-1 px-1 rounded-lg transition-all transform ${
              activeTab === item.id
                ? 'text-[#2fbf71] bg-[rgba(47,191,113,0.16)] scale-105'
                : 'text-gray-400 hover:text-[#2fbf71] hover:bg-[rgba(47,191,113,0.08)] hover:scale-105'
            }`}
            onClick={() => setActiveTab(item.id)}
          >
            {item.id === 'home' ? (
              <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg ${
                activeTab === item.id 
                  ? 'bg-[var(--home-primary)] text-[#0b0e0c] shadow-[0_10px_25px_rgba(31,122,79,0.3)]' 
                  : 'bg-[rgba(47,191,113,0.16)] text-[#2fbf71] shadow-[0_10px_25px_rgba(31,122,79,0.18)]'
              }`}>
                <item.icon className="w-6 h-6" />
              </div>
            ) : (
              <>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center mb-0.5 ${
                  activeTab === item.id 
                    ? 'bg-[var(--home-primary)] text-[#0b0e0c]' 
                    : 'bg-transparent'
                }`}>
                  <item.icon className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-medium">{item.label}</span>
              </>
            )}
          </a>
        ))}
      </div>
    </div>
  );
}
