import { DataStructure } from '@/types';

let cachedData: DataStructure | null = null;

export async function getData(): Promise<DataStructure> {
  if (cachedData) {
    return cachedData;
  }

  try {
    const response = await fetch('/data.json');
    if (!response.ok) {
      throw new Error('Failed to fetch data');
    }
    const data: DataStructure = await response.json();
    cachedData = data;
    return data;
  } catch (error) {
    console.error('Error loading data:', error);
    throw error;
  }
}

export async function getArticles() {
  const data = await getData();
  return data.articles;
}

export async function getArticleBySlug(slug: string) {
  const articles = await getArticles();
  return articles.find(article => article.slug === slug);
}

export async function getArticlesByType(type: 'viaggio' | 'guida') {
  const articles = await getArticles();
  return articles.filter(article => article.type === type);
}

export async function getFeaturedArticles() {
  const articles = await getArticles();
  return articles.filter(article => article.featured);
}

export async function getRelatedArticles(currentArticleId: string, category: string, type: string, limit = 3) {
  const articles = await getArticles();
  return articles
    .filter(article => 
      article.id !== currentArticleId && 
      (article.category === category || article.type === type)
    )
    .slice(0, limit);
}
