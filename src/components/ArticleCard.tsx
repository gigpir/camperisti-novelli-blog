import Image from 'next/image';
import Link from 'next/link';
import { Article } from '@/types';

interface ArticleCardProps {
  article: Article;
}

const ArticleCard = ({ article }: ArticleCardProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('it-IT', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <article className="bg-surface rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-border-light dark:border-border">
      <Link href={`/${article.type === 'viaggio' ? 'articoli' : 'guide'}/${article.slug}`}>
        <div className="relative h-48 w-full">
          <Image
            src={`/images/articles/${article.images[0]}`}
            alt={article.title}
            fill
            className="object-cover hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
              article.type === 'viaggio' 
                ? 'bg-primary/10 text-primary border border-primary/20' 
                : 'bg-secondary/10 text-secondary border border-secondary/20'
            }`}>
              {article.type === 'viaggio' ? 'Viaggio' : 'Guida'}
            </span>
          </div>
          {article.featured && (
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20">
                In evidenza
              </span>
            </div>
          )}
        </div>
      </Link>
      
      <div className="p-6">
        <div className="flex items-center gap-2 text-sm text-foreground-secondary mb-2">
          <span className="font-medium text-primary">{article.category}</span>
          <span>•</span>
          <span>{formatDate(article.date)}</span>
          <span>•</span>
          <span>di {article.author}</span>
        </div>
        
        <Link href={`/${article.type === 'viaggio' ? 'articoli' : 'guide'}/${article.slug}`}>
          <h3 className="text-xl font-bold text-foreground mb-2 hover:text-primary transition-colors duration-200 line-clamp-2">
            {article.title}
          </h3>
        </Link>
        
        <p className="text-foreground-secondary mb-4 line-clamp-3">
          {article.excerpt}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {article.tags.slice(0, 3).map((tag) => (
            <span 
              key={tag}
              className="px-2 py-1 bg-surface-secondary text-foreground-secondary text-xs rounded-md"
            >
              #{tag}
            </span>
          ))}
        </div>
        
        <Link 
          href={`/${article.type === 'viaggio' ? 'articoli' : 'guide'}/${article.slug}`}
          className="inline-flex items-center text-primary hover:text-primary-dark font-medium text-sm transition-colors duration-200"
        >
          Leggi di più
          <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </article>
  );
};

export default ArticleCard;
