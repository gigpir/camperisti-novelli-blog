import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-surface-secondary border-t border-border-light dark:border-border text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo e descrizione */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">Camperisti Novelli</h3>
            <p className="text-foreground-secondary mb-4 max-w-md">
              Diari di viaggio e guide pratiche per camperisti. 
              Segui Andrea e Martina nelle loro avventure attraverso l&apos;Italia e l&apos;Europa.
            </p>
          </div>

          {/* Social e contatti */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Seguici</h4>
            <div className="flex space-x-4">
              <a 
                href="https://instagram.com/camperistinovelli" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-foreground-secondary hover:text-accent transition-colors duration-200"
                aria-label="Seguici su Instagram"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.621 5.367 11.988 11.988 11.988s11.987-5.367 11.987-11.988C24.004 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.326-1.297l-.272-.272c-.815-.815-1.297-1.942-1.297-3.185 0-2.489 2.016-4.506 4.506-4.506s4.506 2.017 4.506 4.506c0 1.243-.482 2.37-1.297 3.185l-.272.272c-.878.807-2.029 1.297-3.326 1.297h-.222zm7.718-9.9H14.41c-.135-.593-.593-1.051-1.186-1.186V4.169c0-.407-.33-.738-.738-.738s-.738.33-.738.738v1.733c-.593.135-1.051.593-1.186 1.186H8.805c-.407 0-.738.33-.738.738s.33.738.738.738h1.757c.135.593.593 1.051 1.186 1.186v1.757c0 .407.33.738.738.738s.738-.33.738-.738V9.636c.593-.135 1.051-.593 1.186-1.186h1.757c.407 0 .738-.33.738-.738s-.33-.738-.738-.738z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Navigation links */}
        <div className="border-t border-border-light dark:border-border mt-8 pt-8">
          <div className="flex flex-wrap justify-center md:justify-start space-x-6 mb-4">
            <Link href="/" className="text-foreground-secondary hover:text-primary transition-colors duration-200">
              Home
            </Link>
            <Link href="/chi-siamo" className="text-foreground-secondary hover:text-primary transition-colors duration-200">
              Chi siamo
            </Link>
            <Link href="/articoli" className="text-foreground-secondary hover:text-primary transition-colors duration-200">
              Articoli
            </Link>
            <Link href="/guide" className="text-foreground-secondary hover:text-primary transition-colors duration-200">
              Guide
            </Link>
            <Link href="/mappa" className="text-foreground-secondary hover:text-primary transition-colors duration-200">
              Mappa
            </Link>
          </div>
          
          <div className="text-center md:text-left text-foreground-secondary text-sm">
            © 2025 Camperisti Novelli – Andrea & Martina
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
