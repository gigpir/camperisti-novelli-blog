export interface Article {
  id: string;
  type: 'viaggio' | 'guida';
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  images: string[];
  category: string;
  tags: string[];
  author: string;
  date: string;
  featured: boolean;
  location: {
    lat: number;
    lng: number;
  };
}

export interface Author {
  bio: string;
}

export interface SiteInfo {
  title: string;
  tagline: string;
  description: string;
  authors: string;
  instagram: string;
  mission: string;
}

export interface DataStructure {
  articles: Article[];
  authors: Record<string, Author>;
  categories: string[];
  siteInfo: SiteInfo;
}
