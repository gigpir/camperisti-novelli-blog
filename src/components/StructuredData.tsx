import { Article } from '@/types';

interface StructuredDataProps {
  article: Article;
  authorBio: string;
}

const StructuredData = ({ article, authorBio }: StructuredDataProps) => {
  const structuredData: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": article.title,
    "description": article.excerpt,
    "image": `https://camperisti-novelli.com/images/articles/${article.images[0]}`,
    "author": {
      "@type": "Person",
      "name": article.author,
      "description": authorBio,
      "url": "https://camperisti-novelli.com/chi-siamo"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Camperisti Novelli",
      "logo": {
        "@type": "ImageObject",
        "url": "https://camperisti-novelli.com/images/logo.png"
      }
    },
    "datePublished": article.date,
    "dateModified": article.date,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://camperisti-novelli.com/${article.type === 'viaggio' ? 'articoli' : 'guide'}/${article.slug}`
    },
    "keywords": article.tags.join(", "),
    "articleSection": article.category,
    "about": {
      "@type": "Thing",
      "name": article.type === 'viaggio' ? 'Viaggi in Camper' : 'Guide Pratiche Camper'
    }
  };

  // Se è un viaggio, aggiungi dati di geolocalizzazione
  if (article.type === 'viaggio' && article.location) {
    structuredData["contentLocation"] = {
      "@type": "Place",
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": article.location.lat,
        "longitude": article.location.lng
      }
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
};

export default StructuredData;
