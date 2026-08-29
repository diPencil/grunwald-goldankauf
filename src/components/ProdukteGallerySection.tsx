import { useState } from 'react';
import { ChevronLeft, ChevronRight, X, Star, Award, Shield } from 'lucide-react';

export default function ProdukteGallerySection() {
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);

  const products = [
    {
      id: 1,
      name: 'Goldbarren',
      category: 'Gold & Edelmetalle',
      image: '/produkte/Goldbarren.jpg',
      description: 'Reines Gold in höchster Qualität - Zertifiziert und versiegelt',
      features: ['Feingold', 'Zertifiziert', 'Versiegelt', 'Sofort verfügbar']
    },
    {
      id: 2,
      name: 'Rolex Submariner',
      category: 'Luxusuhren',
      image: '/produkte/Rolex-Submariner.jpg',
      description: 'Klassische Taucheruhr in ausgezeichnetem Zustand',
      features: ['Original Zertifikat', 'Box & Papiere', 'Serviced', 'Garantie']
    },
    {
      id: 3,
      name: 'Diamant Ring',
      category: 'Schmuck & Diamanten',
      image: '/produkte/Diamant-Ring.jpg',
      description: 'Brillant in Platinfassung - Professionell zertifiziert',
      features: ['Zertifikat', 'Platin', 'Hochwertig', 'Authentisch']
    },
    {
      id: 4,
      name: 'Goldmünzen Set',
      category: 'Gold & Edelmetalle',
      image: '/produkte/Goldmunzen-Set.jpg',
      description: 'Historische Goldmünzen aus verschiedenen Epochen',
      features: ['Historisch', 'Sammlermünzen', 'Zertifiziert', 'Rarität']
    },
    {
      id: 5,
      name: 'Patek Philippe Calatrava',
      category: 'Luxusuhren',
      image: '/produkte/Patek-Philippe-Calatrava.jpg',
      description: 'Elegante Herrenuhr - Exklusive Limited Edition',
      features: ['Limited Edition', 'Original Box', 'Zertifikat', 'Museum Stück']
    },
    {
      id: 6,
      name: 'Smaragd Halskette',
      category: 'Schmuck & Diamanten',
      image: '/produkte/Smaragd-Halskette.jpg',
      description: 'Kolumbianische Smaragde in Goldfassung',
      features: ['Kolumbianisch', 'Gold', 'Zertifiziert', 'Handgefertigt']
    },
    {
      id: 7,
      name: 'Silberbarren',
      category: 'Gold & Edelmetalle',
      image: '/produkte/Silberbarren.jpg',
      description: 'Reines Silber in Investment Qualität - Zertifiziert und versiegelt',
      features: ['Feinsilber', 'Investment', 'Zertifiziert', 'Lagerfähig']
    },
    {
      id: 8,
      name: 'Cartier Santos',
      category: 'Luxusuhren',
      image: '/produkte/Cartier-Santos.jpg',
      description: 'Iconische Sportuhr - Vintage Zustand',
      features: ['Vintage', 'Original', 'Box & Papiere', 'Restauriert']
    }
  ];

  const openModal = (index: number) => {
    setSelectedProduct(index);
  };

  const closeModal = () => {
    setSelectedProduct(null);
  };

  const nextProduct = () => {
    if (selectedProduct !== null) {
      setSelectedProduct((selectedProduct + 1) % products.length);
    }
  };

  const prevProduct = () => {
    if (selectedProduct !== null) {
      setSelectedProduct(selectedProduct === 0 ? products.length - 1 : selectedProduct - 1);
    }
  };

  return (
    <section id="produkte-gallery" className="py-20 bg-gradient-to-br from-[#0b0e0c] to-[#123025]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Unsere <span className="text-gradient-gold">Produkte</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Entdecken Sie unsere exklusive Auswahl an Gold, Luxusuhren und Schmuck
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="group home-surface-card rounded-2xl overflow-hidden border border-[rgba(47,191,113,0.18)] hover:border-[rgba(47,191,113,0.36)] transition-all hover:shadow-gold transform hover:-translate-y-2 cursor-pointer"
              onClick={() => openModal(index)}
            >
              {/* Product Image */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzMzIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPuS4reWbvemHj+WKoOi9veW3peS9nOWTjeW6lzwvdGV4dD48L3N2Zz4=';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute top-4 right-4">
                  <div className="bg-[var(--home-primary)] text-[#0b0e0c] px-2 py-1 rounded-full text-xs font-bold">
                    {product.category}
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="flex items-center mb-2">
                  <div className="flex items-center text-yellow-400">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="ml-1 text-sm font-semibold">Premium</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-400 text-sm mb-4">{product.description}</p>
                <div className="flex justify-center">
                  <a
                    href="https://api.whatsapp.com/send?phone=4915901676009&text=Hallo! Ich interessiere mich für das Produkt: {product.name}"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#1f7a4f] text-white px-4 py-2 rounded-lg font-semibold text-sm hover:bg-[#2fbf71] transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Jetzt anfragen
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-12 mt-16">
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-gold rounded-2xl flex items-center justify-center mx-auto mb-4 border-2 border-[#D4AF37] shadow-lg shadow-[#D4AF37]/20">
              <Shield className="w-10 h-10 text-[#D4AF37]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Zertifizierte Echtheit</h3>
            <p className="text-gray-300">Alle Produkte werden von Experten geprüft und zertifiziert</p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-gold rounded-2xl flex items-center justify-center mx-auto mb-4 border-2 border-[#D4AF37] shadow-lg shadow-[#D4AF37]/20">
              <Award className="w-10 h-10 text-[#D4AF37]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Premium Qualität</h3>
            <p className="text-gray-300">Nur die besten Produkte ausgewählter Marken</p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-gold rounded-2xl flex items-center justify-center mx-auto mb-4 border-2 border-[#D4AF37] shadow-lg shadow-[#D4AF37]/20">
              <Star className="w-10 h-10 text-[#D4AF37]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Exklusive Auswahl</h3>
            <p className="text-gray-300">Kuratierte Sammlung seltener und wertvoller Stücke</p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="#kontakt"
            className="inline-block px-8 py-4 text-lg font-semibold rounded-lg btn-primary-home border-2 border-[#2fbf71] hover:border-[#9be7c0]"
          >
            Produkt anfragen
          </a>
        </div>

        {/* Product Modal */}
        {selectedProduct !== null && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 w-10 h-10 bg-[#1f7a4f] rounded-full flex items-center justify-center hover:bg-[#2fbf71] transition-colors z-10"
            >
              <X className="w-6 h-6 text-white" />
            </button>
            
            <button
              onClick={prevProduct}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-[#1f7a4f] rounded-full flex items-center justify-center hover:bg-[#2fbf71] transition-colors z-10"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            
            <button
              onClick={nextProduct}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-[#1f7a4f] rounded-full flex items-center justify-center hover:bg-[#2fbf71] transition-colors z-10"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>

            <div className="max-w-4xl max-h-[90vh] w-full bg-[#123025] rounded-2xl overflow-hidden">
              <div className="grid lg:grid-cols-2">
                <div className="aspect-square">
                  <img
                    src={products[selectedProduct].image}
                    alt={products[selectedProduct].name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzMzIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPuS4reWbvemHj+WKoOi9veW3peS9nOWTjeW6lzwvdGV4dD48L3N2Zz4=';
                    }}
                  />
                </div>
                <div className="p-8">
                  <div className="mb-4">
                    <span className="bg-[#1f7a4f] text-white px-3 py-1 rounded-full text-sm font-bold">
                      {products[selectedProduct].category}
                    </span>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4">
                    {products[selectedProduct].name}
                  </h3>
                  <p className="text-gray-300 text-lg mb-6">
                    {products[selectedProduct].description}
                  </p>
                  <div className="mb-8">
                    <h4 className="text-white font-semibold mb-3">Eigenschaften:</h4>
                    <ul className="space-y-2">
                      {products[selectedProduct].features.map((feature, index) => (
                        <li key={index} className="flex items-center text-gray-300">
                          <div className="w-2 h-2 bg-[#D4AF37] rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex space-x-4">
                    <a
                      href={`https://api.whatsapp.com/send?phone=4915901676009&text=Hallo! Ich interessiere mich für das Produkt: ${products[selectedProduct].name}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 btn-primary-home px-6 py-3 rounded-lg font-semibold text-center"
                    >
                      WhatsApp
                    </a>
                    <a
                      href="tel:+4915901676009"
                      className="flex-1 border-2 border-[#2fbf71] text-[#9be7c0] px-6 py-3 rounded-lg font-semibold text-center hover:bg-[#1f7a4f] hover:text-white transition-all"
                    >
                      Anrufen
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
