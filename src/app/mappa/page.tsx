'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Layout from '@/components/Layout';
import { Article } from '@/types';
import { getArticles } from '@/utils/data';

// Importa dinamicamente il componente mappa per evitare problemi SSR
const MapComponent = dynamic(() => import('@/components/MapComponent'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-emerald-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Caricamento mappa...</p>
      </div>
    </div>
  )
});

export default function MappaPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState<'all' | 'viaggio' | 'guida'>('all');

  useEffect(() => {
    const loadArticles = async () => {
      try {
        const allArticles = await getArticles();
        setArticles(allArticles);
      } catch (error) {
        console.error('Error loading articles:', error);
      } finally {
        setLoading(false);
      }
    };

    loadArticles();
  }, []);

  const filteredArticles = articles.filter(article => {
    if (selectedType === 'all') return true;
    return article.type === selectedType;
  });

  if (loading) {
    return (
      <Layout>
        <div className="pt-16 h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-emerald-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="pt-16 h-screen flex flex-col">
        {/* Header con filtri */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                  Mappa dei Viaggi
                </h1>
                <p className="text-gray-600 mt-1">
                  Esplora tutti i luoghi che abbiamo visitato
                </p>
              </div>
              
              {/* Filtri */}
              <div className="flex items-center space-x-2 mt-4 sm:mt-0">
                <span className="text-sm text-gray-600 mr-2">Mostra:</span>
                <button
                  onClick={() => setSelectedType('all')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    selectedType === 'all'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Tutti ({articles.length})
                </button>
                <button
                  onClick={() => setSelectedType('viaggio')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    selectedType === 'viaggio'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Viaggi ({articles.filter(a => a.type === 'viaggio').length})
                </button>
                <button
                  onClick={() => setSelectedType('guida')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    selectedType === 'guida'
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Guide ({articles.filter(a => a.type === 'guida').length})
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mappa */}
        <div className="flex-1 relative">
          <MapComponent articles={filteredArticles} />
        </div>

        {/* Legenda */}
        <div className="bg-white border-t">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center justify-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-emerald-600 rounded-full mr-2"></div>
                <span>Destinazioni visitate</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-100 border border-blue-300 rounded mr-2"></div>
                <span>Diari di viaggio</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-100 border border-green-300 rounded mr-2"></div>
                <span>Guide pratiche</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
