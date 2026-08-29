import { useEffect, ReactNode } from 'react';
import SEOHead from './SEOHead';

interface Props {
  title: string;
  children: ReactNode;
}

export default function LegalPageLayout({ title, children }: Props) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <div className="bg-[#f8f9fa] min-h-screen pt-32 pb-20">
      <SEOHead title={`${title} | GRÜNWALD GOLDANKAUF`} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 sm:p-12 lg:p-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#D4AF37] border-b-2 border-[#D4AF37]/30 pb-6 mb-12">
            {title}
          </h1>
          <div className="max-w-[950px] text-gray-700 text-lg leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
