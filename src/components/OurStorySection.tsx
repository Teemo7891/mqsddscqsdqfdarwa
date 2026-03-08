import { Heart, Coffee, Plane, Diamond } from 'lucide-react';

const timeline = [
  {
    icon: Coffee,
    date: 'Septembre 2018',
    title: 'Notre Première Rencontre',
    description:
      'Un café, un sourire, et tout a commencé. Nous nous sommes rencontrés lors d\'une soirée entre amis à Paris. Le coup de foudre fut immédiat.',
    image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=400&q=80',
  },
  {
    icon: Heart,
    date: 'Décembre 2018',
    title: 'Premier Rendez-vous',
    description:
      'Une promenade le long de la Seine, sous les lumières de Noël. Ce soir-là, nous avons su que c\'était le début d\'une belle histoire.',
    image: 'https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=400&q=80',
  },
  {
    icon: Plane,
    date: 'Été 2021',
    title: 'Notre Premier Voyage',
    description:
      'La Toscane, ses vignobles et ses couchers de soleil. Un voyage qui a renforcé notre amour et nous a rapprochés encore plus.',
    image: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=400&q=80',
  },
  {
    icon: Diamond,
    date: 'Février 2024',
    title: 'La Demande',
    description:
      'Au sommet de la Tour Eiffel, sous un ciel étoilé, Mohammed a posé un genou à terre. La réponse fut un \"oui\" rempli de larmes de joie.',
    image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=400&q=80',
  },
];

export default function OurStorySection() {
  return (
    <section id="notre-histoire" className="py-24 bg-white relative">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.5em] uppercase text-gold mb-4">
            Comment tout a commencé
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl text-charcoal mb-4 italic">
            Notre Histoire
          </h2>
          <div className="ornament-divider text-gold">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent hidden md:block" />

          {timeline.map((item, index) => {
            const Icon = item.icon;
            const isLeft = index % 2 === 0;
            return (
              <div key={index} className="mb-16 last:mb-0">
                {/* Mobile layout */}
                <div className="md:hidden flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-cream border-2 border-gold/40 flex items-center justify-center mb-4 shadow-md">
                    <Icon className="w-5 h-5 text-gold" />
                  </div>
                  <span className="font-[family-name:var(--font-montserrat)] text-xs tracking-widest uppercase text-gold mb-3">
                    {item.date}
                  </span>
                  <div className="w-full rounded-sm overflow-hidden shadow-lg mb-4">
                    <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
                  </div>
                  <h3 className="font-[family-name:var(--font-playfair)] text-xl text-charcoal mb-2 text-center">
                    {item.title}
                  </h3>
                  <p className="font-[family-name:var(--font-cormorant)] text-lg text-warm-gray text-center leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Desktop layout */}
                <div className="hidden md:grid md:grid-cols-[1fr_60px_1fr] items-center">
                  <div className={`${isLeft ? 'pr-10' : 'order-3 pl-10'}`}>
                    <div className={`${isLeft ? 'text-right' : 'text-left'}`}>
                      <span className="font-[family-name:var(--font-montserrat)] text-xs tracking-widest uppercase text-gold">
                        {item.date}
                      </span>
                      <h3 className="font-[family-name:var(--font-playfair)] text-2xl text-charcoal mt-2 mb-3">
                        {item.title}
                      </h3>
                      <p className="font-[family-name:var(--font-cormorant)] text-lg text-warm-gray leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-center order-2">
                    <div className="w-14 h-14 rounded-full bg-cream border-2 border-gold/40 flex items-center justify-center shadow-lg z-10">
                      <Icon className="w-6 h-6 text-gold" />
                    </div>
                  </div>
                  <div className={`${isLeft ? 'order-3 pl-10' : 'pr-10'}`}>
                    <div className="rounded-sm overflow-hidden shadow-xl group">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
