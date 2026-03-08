import { Gift, ExternalLink, Home, Plane as PlaneIcon } from 'lucide-react';

const gifts = [
  {
    icon: Home,
    title: 'Liste de Mariage',
    description: 'Participez à la décoration de notre futur nid d\'amour.',
    link: 'https://www.zankyou.com',
    linkText: 'Voir la liste',
    color: 'from-blush/20 to-blush-light/20',
  },
  {
    icon: PlaneIcon,
    title: 'Voyage de Noces',
    description: 'Offrez-nous un bout de notre lune de miel aux Maldives.',
    link: 'https://www.zankyou.com',
    linkText: 'Contribuer',
    color: 'from-sage-light/20 to-sage/10',
  },
  {
    icon: Gift,
    title: 'Cagnotte',
    description: 'Votre générosité est le plus beau des cadeaux.',
    link: 'https://www.leetchi.com',
    linkText: 'Participer',
    color: 'from-gold-light/20 to-gold/10',
  },
];

export default function GiftSection() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.5em] uppercase text-gold mb-4">
            Votre présence est notre plus beau cadeau
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl text-charcoal mb-4 italic">
            Liste de Cadeaux
          </h2>
          <div className="ornament-divider text-gold mb-6">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
          <p className="font-[family-name:var(--font-cormorant)] text-xl text-warm-gray max-w-2xl mx-auto">
            Si toutefois vous souhaitez nous gâter, voici quelques idées pour contribuer à notre bonheur.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {gifts.map((gift, index) => {
            const Icon = gift.icon;
            return (
              <div
                key={index}
                className={`bg-gradient-to-br ${gift.color} border border-gold/10 rounded-sm p-8 text-center hover:shadow-xl hover:shadow-gold/5 transition-all duration-500 hover:-translate-y-1 group`}
              >
                <div className="w-16 h-16 rounded-full bg-white shadow-md flex items-center justify-center mx-auto mb-5 group-hover:shadow-lg transition-shadow">
                  <Icon className="w-7 h-7 text-gold" />
                </div>
                <h3 className="font-[family-name:var(--font-playfair)] text-xl text-charcoal mb-3">
                  {gift.title}
                </h3>
                <p className="font-[family-name:var(--font-cormorant)] text-lg text-warm-gray mb-6 leading-relaxed">
                  {gift.description}
                </p>
                <a
                  href={gift.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-gold hover:text-gold-dark font-[family-name:var(--font-montserrat)] text-xs tracking-widest uppercase transition-colors group/link"
                >
                  {gift.linkText}
                  <ExternalLink className="w-3 h-3 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
