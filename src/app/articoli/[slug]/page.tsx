import { notFound } from 'next/navigation';
import Layout from '@/components/Layout';
import ImageCarousel from '@/components/ImageCarousel';
import ArticleCard from '@/components/ArticleCard';
import StructuredData from '@/components/StructuredData';
import { getServerArticleBySlug, getServerRelatedArticles, getServerData } from '@/utils/server-data';

interface ArticlePageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getServerArticleBySlug(slug);
  
  if (!article) {
    return {
      title: 'Articolo non trovato',
    };
  }

  return {
    title: `${article.title} | Camperisti Novelli`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [`/images/articles/${article.images[0]}`],
      type: 'article',
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getServerArticleBySlug(slug);
  
  if (!article || article.type !== 'viaggio') {
    notFound();
  }

  const relatedArticles = await getServerRelatedArticles(
    article.id, 
    article.category, 
    article.type
  );
  
  const data = await getServerData();
  const author = data.authors[article.author];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('it-IT', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <>
      <StructuredData article={article} authorBio={author.bio} />
      <Layout>
        <div className="pt-16">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <header className="mb-8">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                Diario di Viaggio
              </span>
              <span className="font-medium text-emerald-600">{article.category}</span>
              <span>•</span>
              <span>{formatDate(article.date)}</span>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              {article.title}
            </h1>
            
            <p className="text-xl text-gray-600 mb-6">
              {article.excerpt}
            </p>
            
            <div className="flex items-center text-gray-600">
              <span>di</span>
              <span className="ml-1 font-medium text-gray-900">{article.author}</span>
              {article.location && (
                <>
                  <span className="mx-2">•</span>
                  <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-sm">
                    {article.location.lat.toFixed(4)}, {article.location.lng.toFixed(4)}
                  </span>
                </>
              )}
            </div>
          </header>

          {/* Image Carousel */}
          <div className="mb-12">
            <ImageCarousel images={article.images} title={article.title} />
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none mb-12">
            {article.content.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                return (
                  <h3 key={index} className="text-xl font-bold text-gray-900 mt-8 mb-4">
                    {paragraph.slice(2, -2)}
                  </h3>
                );
              }
              return (
                <p key={index} className="mb-6 text-gray-700 leading-relaxed">
                  {paragraph}
                </p>
              );
            })}
          </div>

          {/* Tags */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Tag</h3>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span 
                  key={tag}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Author Bio */}
          <div className="border-t border-gray-200 pt-8 mb-12">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Informazioni sull&apos;autore
            </h3>
            <div className="bg-gray-50 rounded-lg p-6">
              <h4 className="font-semibold text-gray-900 mb-2">{article.author}</h4>
              <p className="text-gray-600">{author.bio}</p>
            </div>
          </div>
        </article>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="bg-gray-50 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-12">
                Articoli Correlati
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedArticles.map((relatedArticle) => (
                  <ArticleCard key={relatedArticle.id} article={relatedArticle} />
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </Layout>
    </>
  );
}
