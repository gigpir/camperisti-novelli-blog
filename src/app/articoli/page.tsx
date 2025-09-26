'use client';

import { useState, useEffect } from 'react';
import Layout from '@/components/Layout';
import ArticleCard from '@/components/ArticleCard';
import SearchBar from '@/components/SearchBar';
import { Article } from '@/types';
import { getArticlesByType } from '@/utils/data';

export default function ArticoliPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [filteredArticles, setFilteredArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadArticles = async () => {
      try {
        const viaggiArticles = await getArticlesByType('viaggio');
        const sortedArticles = viaggiArticles.sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        setArticles(sortedArticles);
        setFilteredArticles(sortedArticles);
      } catch (error) {
        console.error('Error loading articles:', error);
      } finally {
        setLoading(false);
      }
    };

    loadArticles();
  }, []);

  const handleSearchResults = (results: Article[]) => {
    setFilteredArticles(results);
  };

  if (loading) {
    return (
      <Layout>
        <div className="pt-16 min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-emerald-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="pt-16">
        {/* Header */}
        <section className="bg-primary text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Diari di Viaggio
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Scopri le nostre avventure in camper attraverso l&apos;Italia e l&apos;Europa. 
              Ogni viaggio è una storia da raccontare.
            </p>
          </div>
        </section>

        {/* Search and Articles */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SearchBar articles={articles} onResults={handleSearchResults} />
            
            {filteredArticles.length === 0 ? (
              <div className="text-center py-12">
                <svg className="mx-auto h-24 w-24 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.007-5.824-2.562M15 6.306a7.962 7.962 0 00-6 0m6 0V4a2 2 0 00-2-2h-2a2 2 0 00-2 2v2.306" />
                </svg>
                <h3 className="mt-4 text-lg font-medium text-gray-900">Nessun articolo trovato</h3>
                <p className="mt-2 text-gray-500">
                  Prova a modificare i termini di ricerca o esplora tutti gli articoli disponibili.
                </p>
              </div>
            ) : (
              <>
                <div className="mb-6 text-center">
                  <p className="text-gray-600">
                    {filteredArticles.length === articles.length 
                      ? `${articles.length} articoli di viaggio` 
                      : `${filteredArticles.length} di ${articles.length} articoli`
                    }
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredArticles.map((article) => (
                    <ArticleCard key={article.id} article={article} />
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </div>
    </Layout>
  );
}
