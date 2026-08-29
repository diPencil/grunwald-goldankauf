import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryImages = [
    {
      id: 1,
      src: '/gallery/Bildergalerie (1).jpeg',
      alt: 'Gold Kollektion 1',
      title: 'Exklusive Goldkollektion'
    },
    {
      id: 2,
      src: '/gallery/Bildergalerie (3).jpeg',
      alt: 'Luxusuhren 1',
      title: 'Luxusuhren'
    },
    {
      id: 3,
      src: '/gallery/Bildergalerie (4).jpeg',
      alt: 'Gold Kollektion 2',
      title: 'Premium Goldstücke'
    },
    {
      id: 4,
      src: '/gallery/Bildergalerie (5).jpeg',
      alt: 'Schmuck Kollektion 1',
      title: 'Edle Schmuckstücke'
    },
    {
      id: 5,
      src: '/gallery/Bildergalerie (6).jpeg',
      alt: 'Luxusuhren 2',
      title: 'Exklusive Uhren'
    },
    {
      id: 6,
      src: '/gallery/Bildergalerie (7).jpeg',
      alt: 'Gold Kollektion 3',
      title: 'Klassische Goldstücke'
    },
    {
      id: 7,
      src: '/gallery/Bildergalerie (8).jpeg',
      alt: 'Schmuck Kollektion 2',
      title: 'Elegante Schmuckstücke'
    },
    {
      id: 8,
      src: '/gallery/Bildergalerie (9).jpeg',
      alt: 'Gold Kollektion 4',
      title: 'Premium Goldstücke'
    },
    {
      id: 9,
      src: '/gallery/Bildergalerie (10).jpeg',
      alt: 'Schmuck Kollektion 3',
      title: 'Edle Schmuckstücke'
    },
    {
      id: 10,
      src: '/gallery/Bildergalerie (11).jpeg',
      alt: 'Luxusuhren 3',
      title: 'Exklusive Uhren'
    },
    {
      id: 11,
      src: '/gallery/Bildergalerie (12).jpeg',
      alt: 'Gold Kollektion 5',
      title: 'Klassische Goldstücke'
    },
    {
      id: 12,
      src: '/gallery/Bildergalerie (13).jpeg',
      alt: 'Schmuck Kollektion 4',
      title: 'Elegante Schmuckstücke'
    },
    {
      id: 13,
      src: '/gallery/Bildergalerie (14).jpeg',
      alt: 'Luxusuhren 4',
      title: 'Premium Uhren'
    },
    {
      id: 14,
      src: '/gallery/Bildergalerie (16).jpeg',
      alt: 'Schmuck Kollektion 5',
      title: 'Luxus-Schmuck'
    },
    {
      id: 15,
      src: '/gallery/Bildergalerie (17).jpeg',
      alt: 'Luxusuhren 5',
      title: 'Edle Uhren'
    },
    {
      id: 16,
      src: '/gallery/Bildergalerie (18).jpeg',
      alt: 'Gold Kollektion 6',
      title: 'Premium Goldstücke'
    }
  ];

  const openModal = (index: number) => {
    setSelectedImage(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1);
    }
  };

  return (
    <section id="gallery" className="py-20 bg-gradient-to-br from-[#0b0e0c] to-[#123025]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#D4AF37] mb-6">
            Bildergalerie
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Entdecken Sie unsere einzigartige Kollektion aus Gold, Schmuck und Luxusuhren
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className="group relative aspect-square overflow-hidden rounded-xl cursor-pointer"
              onClick={() => openModal(index)}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/20 to-[#F8E71C]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#D4AF37] rounded-full flex items-center justify-center mb-2 mx-auto">
                    <ChevronRight className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-white font-semibold text-sm">{image.title}</p>
                </div>
              </div>
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzMzIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPuS4reWbvemHj+WKoOi9veW3peS9nOWTjeW6lzwvdGV4dD48L3N2Zz4=';
                }}
              />
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedImage !== null && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 w-10 h-10 bg-[#1f7a4f] rounded-full flex items-center justify-center hover:bg-[#2fbf71] transition-colors z-10"
            >
              <X className="w-6 h-6 text-white" />
            </button>
            
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-[#1f7a4f] rounded-full flex items-center justify-center hover:bg-[#2fbf71] transition-colors z-10"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-[#1f7a4f] rounded-full flex items-center justify-center hover:bg-[#2fbf71] transition-colors z-10"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>

            <div className="max-w-4xl max-h-[90vh] w-full">
              <img
                src={galleryImages[selectedImage].src}
                alt={galleryImages[selectedImage].alt}
                className="w-full h-full object-contain rounded-lg"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzMzIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iI2ZmZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPuS4reWbvemHj+WKoOi9veW3peS9nOWTjeW6lzwvdGV4dD48L3N2Zz4=';
                }}
              />
              <div className="text-center mt-4">
                <h3 className="text-xl font-bold text-[#D4AF37] mb-2">
                  {galleryImages[selectedImage].title}
                </h3>
                <p className="text-gray-300">
                  {selectedImage + 1} von {galleryImages.length}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
