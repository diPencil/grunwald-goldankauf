import Hero from '../components/Hero';
import GoldankaufSection from '../components/GoldankaufSection';
import LuxusuhrenSection from '../components/LuxusuhrenSection';
import SchmuckSection from '../components/SchmuckSection';
import ProdukteGallerySection from '../components/ProdukteGallerySection';
import BewertungenSection from '../components/BewertungenSection';
import UeberUnsSection from '../components/UeberUnsSection';
import StandorteSection from '../components/StandorteSection';
import GallerySection from '../components/GallerySection';
import FAQSection from '../components/FAQSection';
import KontaktSection from '../components/KontaktSection';
import SEOHead from '../components/SEOHead';

export default function HomePage() {
  return (
    <>
      <SEOHead title="GRÜNWALD GOLDANKAUF – Goldankauf in Grünwald & München" />
      <Hero />
      <GoldankaufSection />
      <LuxusuhrenSection />
      <SchmuckSection />
      <ProdukteGallerySection />
      <BewertungenSection />
      <UeberUnsSection />
      <StandorteSection />
      <GallerySection />
      <FAQSection />
      <KontaktSection />
    </>
  );
}
