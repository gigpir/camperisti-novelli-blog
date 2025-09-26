import Image from 'next/image';
import Layout from '@/components/Layout';
import { getServerData } from '@/utils/server-data';

export const metadata = {
  title: 'Chi Siamo | Camperisti Novelli',
  description: 'Conosci Andrea e Martina, i creatori di Camperisti Novelli. Scopri la nostra storia e la passione che ci guida nei viaggi in camper.',
};

export default async function ChiSiamoPage() {
  const data = await getServerData();
  const { siteInfo, authors } = data;

  return (
    <Layout>
      <div className="pt-16">
        {/* Hero Section */}
        <section className="relative bg-primary text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Chi Siamo
            </h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Scopri la storia di Andrea e Martina e la passione che li ha portati 
              a condividere le loro avventure in camper con il mondo.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Introduzione */}
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Ciao, siamo Andrea e Martina!
              </h2>
              <p className="text-lg text-foreground-secondary max-w-4xl mx-auto leading-relaxed">
                {siteInfo.mission}
              </p>
            </div>

            {/* Foto di coppia */}
            <div className="mb-16">
              <div className="relative h-96 md:h-[500px] w-full max-w-4xl mx-auto rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="/images/authors/andrea-martina.jpg"
                  alt="Andrea e Martina - Camperisti Novelli"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Sezioni individuali */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
              {/* Andrea */}
              <div className="text-center lg:text-left">
                <div className="relative h-80 w-full mb-6 rounded-lg overflow-hidden shadow-lg">
                  <Image
                    src="/images/authors/andrea-martina.jpg"
                    alt="Andrea"
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Andrea</h3>
                <p className="text-foreground-secondary leading-relaxed mb-4">
                  {authors.Andrea.bio}
                </p>
                <p className="text-foreground-secondary leading-relaxed">
                  La sua curiosità per i luoghi meno battuti e la capacità di scovare 
                  panorami mozzafiato rendono ogni viaggio un&apos;esperienza unica. 
                  Quando non è alla guida del camper, lo trovi con la macchina fotografica 
                  in mano, pronto a catturare l&apos;essenza di ogni momento.
                </p>
              </div>

              {/* Martina */}
              <div className="text-center lg:text-left">
                <div className="relative h-80 w-full mb-6 rounded-lg overflow-hidden shadow-lg">
                  <Image
                    src="/images/authors/andrea-martina.jpg"
                    alt="Martina"
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Martina</h3>
                <p className="text-foreground-secondary leading-relaxed mb-4">
                  {authors.Martina.bio}
                </p>
                <p className="text-foreground-secondary leading-relaxed">
                  Il suo talento nell&apos;organizzazione e la passione per la cultura locale 
                  ci permettono di vivere ogni destinazione nel modo più autentico possibile. 
                  Dalle ricerche pre-viaggio alla documentazione delle esperienze, 
                  Martina è l&apos;anima narrativa dei nostri viaggi.
                </p>
              </div>
            </div>

            {/* La nostra storia */}
            <div className="bg-surface-secondary rounded-lg p-8 md:p-12 mb-16">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6 text-center">
                La Nostra Storia
              </h3>
              <div className="prose prose-lg max-w-none text-foreground-secondary">
                <p className="mb-6">
                  Tutto è iniziato con un sogno condiviso: esplorare l&apos;Italia e l&apos;Europa 
                  in totale libertà, senza vincoli di orari o prenotazioni. L&apos;idea del camper 
                  ci ha conquistato immediatamente - la possibilità di portare casa con noi, 
                  di svegliarci ogni mattina in un posto diverso, di cambiare programma 
                  seguendo solo la curiosità del momento.
                </p>
                <p className="mb-6">
                  Il nostro primo viaggio è stato un weekend in Toscana. Ricordiamo ancora 
                  l&apos;emozione di parcheggiare il camper sotto le stelle, di cucinare 
                  all&apos;aperto e di addormentarci cullati dal silenzio della campagna. 
                  Da quel momento sapevamo che avevamo trovato il nostro modo di viaggiare.
                </p>
                <p>
                  Oggi, dopo centinaia di chilometri e decine di destinazioni, la passione 
                  è rimasta intatta. Anzi, si è arricchita del desiderio di condividere 
                  le nostre esperienze, i nostri errori e le nostre scoperte con altri 
                  camperisti novelli come eravamo noi all&apos;inizio.
                </p>
              </div>
            </div>

            {/* Mission e valori */}
            <div className="text-center mb-16">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-8">
                La Nostra Mission
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-6 bg-surface rounded-lg shadow-md border border-border-light dark:border-border">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Ispirare</h4>
                  <p className="text-foreground-secondary">
                    Mostrare che viaggiare in camper è accessibile a tutti e può regalare 
                    esperienze indimenticabili.
                  </p>
                </div>

                <div className="p-6 bg-surface rounded-lg shadow-md border border-border-light dark:border-border">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Guidare</h4>
                  <p className="text-foreground-secondary">
                    Condividere consigli pratici e guide utili per chi si avvicina 
                    al mondo del camper.
                  </p>
                </div>

                <div className="p-6 bg-surface rounded-lg shadow-md border border-border-light dark:border-border">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">Connettere</h4>
                  <p className="text-foreground-secondary">
                    Creare una comunità di viaggiatori che condividono la passione 
                    per l&apos;avventura e la scoperta.
                  </p>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-emerald-600 rounded-lg p-8 md:p-12 text-center text-white">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Unisciti alla Nostra Avventura
              </h3>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Seguici sui social per non perderti i nostri prossimi viaggi e 
                per condividere le tue esperienze di camperista!
              </p>
              <a 
                href={`https://instagram.com/${siteInfo.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-white hover:bg-gray-100 text-emerald-600 px-8 py-3 rounded-lg font-medium transition-colors duration-200"
              >
                <svg className="mr-2 h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.621 5.367 11.988 11.988 11.988s11.987-5.367 11.987-11.988C24.004 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.326-1.297l-.272-.272c-.815-.815-1.297-1.942-1.297-3.185 0-2.489 2.016-4.506 4.506-4.506s4.506 2.017 4.506 4.506c0 1.243-.482 2.37-1.297 3.185l-.272.272c-.878.807-2.029 1.297-3.326 1.297h-.222zm7.718-9.9H14.41c-.135-.593-.593-1.051-1.186-1.186V4.169c0-.407-.33-.738-.738-.738s-.738.33-.738.738v1.733c-.593.135-1.051.593-1.186 1.186H8.805c-.407 0-.738.33-.738.738s.33.738.738.738h1.757c.135.593.593 1.051 1.186 1.186v1.757c0 .407.33.738.738.738s.738-.33.738-.738V9.636c.593-.135 1.051-.593 1.186-1.186h1.757c.407 0 .738-.33.738-.738s-.33-.738-.738-.738z"/>
                </svg>
                Seguici su Instagram
              </a>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
