import { DataStructure } from '@/types';
import fs from 'fs';
import path from 'path';

let cachedData: DataStructure | null = null;

export async function getServerData(): Promise<DataStructure> {
  if (cachedData) {
    return cachedData;
  }

  try {
    const filePath = path.join(process.cwd(), 'public', 'data.json');
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const data: DataStructure = JSON.parse(fileContents);
    cachedData = data;
    return data;
  } catch (error) {
    console.error('Error loading data:', error);
    throw error;
  }
}

export async function getServerArticles() {
  const data = await getServerData();
  return data.articles;
}

export async function getServerArticleBySlug(slug: string) {
  const articles = await getServerArticles();
  return articles.find(article => article.slug === slug);
}

export async function getServerArticlesByType(type: 'viaggio' | 'guida') {
  const articles = await getServerArticles();
  return articles.filter(article => article.type === type);
}

export async function getServerFeaturedArticles() {
  const articles = await getServerArticles();
  return articles.filter(article => article.featured);
}

export async function getServerRelatedArticles(currentArticleId: string, category: string, type: string, limit = 3) {
  const articles = await getServerArticles();
  return articles
    .filter(article => 
      article.id !== currentArticleId && 
      (article.category === category || article.type === type)
    )
    .slice(0, limit);
}
