'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/chi-siamo', label: 'Chi siamo' },
    { href: '/articoli', label: 'Articoli' },
    { href: '/guide', label: 'Guide' },
    { href: '/mappa', label: 'Mappa' },
  ];

  const navbarClasses = `
    fixed top-0 w-full z-50 transition-all duration-300
    ${isHomePage && !isScrolled 
      ? 'bg-transparent' 
      : 'bg-surface/95 backdrop-blur-sm shadow-md border-b border-border-light dark:border-border'
    }
  `;

  const linkClasses = (href: string) => `
    text-sm font-medium transition-colors duration-200 hover:text-primary-light
    ${pathname === href ? 'text-primary' : ''}
    ${isHomePage && !isScrolled ? 'text-white hover:text-primary-light' : 'text-foreground'}
  `;

  return (
    <nav className={navbarClasses}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className={`text-xl font-bold transition-colors duration-200 ${
              isHomePage && !isScrolled ? 'text-white' : 'text-foreground'
            }`}>
              Camperisti Novelli
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={linkClasses(item.href)}
              >
                {item.label}
              </Link>
            ))}
            <ThemeToggle />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 rounded-md transition-colors duration-200 ${
                isHomePage && !isScrolled 
                  ? 'text-white hover:bg-white/10' 
                  : 'text-foreground hover:bg-surface-secondary'
              }`}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-surface/95 backdrop-blur-sm rounded-lg mt-2 border border-border-light">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block px-3 py-2 text-base font-medium text-foreground hover:text-primary hover:bg-surface-secondary rounded-md transition-colors duration-200 ${
                    pathname === item.href ? 'text-primary bg-surface-secondary' : ''
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
