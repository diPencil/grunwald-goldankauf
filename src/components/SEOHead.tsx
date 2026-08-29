import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://grunwaldgoldankauf.de';

interface SEOHeadProps {
  title?: string;
  canonical?: string;
  robots?: string;
}

export default function SEOHead({ title, canonical, robots }: SEOHeadProps) {
  const location = useLocation();

  useEffect(() => {
    // Set document title
    if (title) {
      document.title = title;
    }

    // Manage canonical link
    const canonicalUrl = canonical || `${SITE_URL}${location.pathname === '/' ? '/' : location.pathname}`;
    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonicalUrl);

    // Manage robots meta if provided
    if (robots) {
      let meta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'robots');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', robots);
    }

    // Cleanup: remove canonical on unmount so the next route sets its own
    return () => {
      if (link && link.parentNode) {
        link.parentNode.removeChild(link);
      }
    };
  }, [title, canonical, robots, location.pathname]);

  return null;
}
