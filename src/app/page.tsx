import Image from 'next/image';
import Link from 'next/link';
import Layout from '@/components/Layout';
import ArticleCard from '@/components/ArticleCard';
import { getServerData } from '@/utils/server-data';

export default async function Home() {
  const data = await getServerData();
  const featuredArticles = data.articles.filter(article => article.featured);
  const latestArticles = data.articles
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 6);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero/camper-hero.jpg"
            alt="Camper in viaggio"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Camperisti Novelli
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            {data.siteInfo.tagline}
          </p>
          <p className="text-lg mb-8 opacity-80 max-w-2xl mx-auto">
            {data.siteInfo.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/articoli"
              className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200"
            >
              Scopri i nostri viaggi
            </Link>
            <Link 
              href="/guide"
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 border border-white/30"
            >
              Leggi le guide
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Sezione Introduttiva */}
      <section className="py-16 bg-surface-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Ciao, siamo Andrea e Martina!
              </h2>
              <p className="text-lg text-foreground-secondary mb-6">
                {data.siteInfo.mission}
              </p>
              <p className="text-foreground-secondary mb-8">
                Andrea {data.authors.Andrea.bio}
              </p>
              <p className="text-foreground-secondary mb-8">
                Martina {data.authors.Martina.bio}
              </p>
              <Link 
                href="/chi-siamo"
                className="inline-flex items-center bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
              >
                Scopri di più su di noi
                <svg className="ml-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="relative">
              <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="/images/authors/andrea-martina.jpg"
                  alt="Andrea e Martina"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Articoli in Evidenza */}
      {featuredArticles.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Articoli in Evidenza
              </h2>
              <p className="text-lg text-foreground-secondary max-w-2xl mx-auto">
                I nostri viaggi e guide più popolari selezionati per te
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Ultimi Articoli */}
      <section className="py-16 bg-surface-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ultimi Articoli
            </h2>
            <p className="text-lg text-foreground-secondary max-w-2xl mx-auto">
              Le nostre ultime avventure e consigli di viaggio
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link 
              href="/articoli"
              className="inline-flex items-center bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200"
            >
              Vedi tutti gli articoli
              <svg className="ml-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Seguici nelle nostre avventure
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Non perderti i nostri prossimi viaggi e consigli pratici per il camper. 
            Seguici su Instagram per aggiornamenti quotidiani!
          </p>
          <a 
            href={`https://instagram.com/${data.siteInfo.instagram.replace('@', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-white hover:bg-surface text-primary px-8 py-3 rounded-lg font-medium transition-colors duration-200"
          >
            <svg className="mr-2 h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.621 5.367 11.988 11.988 11.988s11.987-5.367 11.987-11.988C24.004 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.326-1.297l-.272-.272c-.815-.815-1.297-1.942-1.297-3.185 0-2.489 2.016-4.506 4.506-4.506s4.506 2.017 4.506 4.506c0 1.243-.482 2.37-1.297 3.185l-.272.272c-.878.807-2.029 1.297-3.326 1.297h-.222zm7.718-9.9H14.41c-.135-.593-.593-1.051-1.186-1.186V4.169c0-.407-.33-.738-.738-.738s-.738.33-.738.738v1.733c-.593.135-1.051.593-1.186 1.186H8.805c-.407 0-.738.33-.738.738s.33.738.738.738h1.757c.135.593.593 1.051 1.186 1.186v1.757c0 .407.33.738.738.738s.738-.33.738-.738V9.636c.593-.135 1.051-.593 1.186-1.186h1.757c.407 0 .738-.33.738-.738s-.33-.738-.738-.738z"/>
            </svg>
            Seguici su Instagram
          </a>
        </div>
      </section>
    </Layout>
  );
}