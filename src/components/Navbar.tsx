import { useState, useEffect } from 'react';
import { Heart, Menu, X } from 'lucide-react';

const navLinks = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#ceremonie', label: 'Cérémonie' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream/95 backdrop-blur-md shadow-lg shadow-gold/5 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#accueil" className="flex items-center gap-2 group">
          <Heart
            className={`w-5 h-5 transition-colors duration-300 ${
              scrolled ? 'text-gold' : 'text-white'
            } group-hover:text-blush-dark fill-current`}
          />
          <span
            className={`font-[family-name:var(--font-script)] text-2xl transition-colors duration-300 ${
              scrolled ? 'text-gold-dark' : 'text-white'
            }`}
          >
            S & M
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-[family-name:var(--font-montserrat)] font-medium tracking-widest uppercase transition-all duration-300 hover:text-gold relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-gold after:transition-all after:duration-300 hover:after:w-full ${
                scrolled ? 'text-charcoal' : 'text-white/90'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`md:hidden transition-colors ${scrolled ? 'text-charcoal' : 'text-white'}`}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-cream/98 backdrop-blur-lg border-t border-gold/20 animate-fade-in-up">
          <div className="flex flex-col items-center py-6 gap-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-[family-name:var(--font-montserrat)] font-medium tracking-widest uppercase text-charcoal hover:text-gold transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
