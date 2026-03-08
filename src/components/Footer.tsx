import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal relative overflow-hidden">
      {/* Decorative top border */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="max-w-5xl mx-auto px-6 py-16">
        {/* Names */}
        <div className="text-center mb-12">
          <h2 className="font-[family-name:var(--font-script)] text-5xl sm:text-6xl text-gold-light mb-4">
            Sophia & Mohammed
          </h2>
          <p className="font-[family-name:var(--font-cormorant)] text-xl text-white/50 italic">
            27 Mars 2026 • Oujda, Maroc
          </p>
        </div>



        {/* Quick links */}
        <div className="flex flex-wrap items-center justify-center gap-6 mb-12">
          {[
            { href: '#accueil', label: 'Accueil' },
            { href: '#ceremonie', label: 'Cérémonie' },
            { href: '#rsvp', label: 'RSVP' },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.3em] uppercase text-white/40 hover:text-gold-light transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="font-[family-name:var(--font-cormorant)] text-white/30 text-base flex items-center justify-center gap-2">
            Fait avec <Heart className="w-3 h-3 text-blush fill-blush" /> par ta sœur Maroua
          </p>
          <p className="font-[family-name:var(--font-montserrat)] text-[10px] text-white/20 mt-2 tracking-wider">
            © 2026 Sophia & Mohammed — Tous droits réservés
          </p>
        </div>
      </div>
    </footer>
  );
}
