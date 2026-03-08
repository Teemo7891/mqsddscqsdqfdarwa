import { MapPin, Clock, UtensilsCrossed, ExternalLink, Navigation } from 'lucide-react';

const events = [
  {
    icon: UtensilsCrossed,
    title: 'Réception & Dîner',
    time: '21h00',
    location: 'La salle des fetes providence',
    address: 'Oujda, Maroc',
    description: 'Un dîner gastronomique suivi d\'une soirée dansante sous les étoiles.',
    mapLink: 'https://maps.google.com/?q=La+salle+des+fetes+providence+oujda',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=80',
  },
];

export default function CeremonySection() {
  return (
    <section id="ceremonie" className="py-24 relative overflow-hidden">
      {/* Background Image Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1920&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/60 to-charcoal/90 backdrop-blur-sm" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.5em] uppercase text-gold-light mb-4">
            Rejoignez-nous pour célébrer
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl text-white mb-4 italic">
            La Cérémonie
          </h2>
          <div className="ornament-divider text-gold-light">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        </div>

        <div className="max-w-xl mx-auto">
          {events.map((event, index) => {
            const Icon = event.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-sm overflow-hidden shadow-xl shadow-charcoal/5 group hover:shadow-2xl hover:shadow-gold/10 transition-all duration-500"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-gold/90 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-[family-name:var(--font-cormorant)] text-white text-2xl font-semibold">
                      {event.title}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="w-4 h-4 text-gold" />
                    <span className="font-[family-name:var(--font-montserrat)] text-sm text-charcoal font-medium">
                      {event.time}
                    </span>
                  </div>
                  <div className="flex items-start gap-3 mb-4">
                    <MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                    <div>
                      <p className="font-[family-name:var(--font-montserrat)] text-sm text-charcoal font-medium">
                        {event.location}
                      </p>
                      <p className="font-[family-name:var(--font-montserrat)] text-xs text-warm-gray mt-1">
                        {event.address}
                      </p>
                    </div>
                  </div>
                  <p className="font-[family-name:var(--font-cormorant)] text-lg text-warm-gray leading-relaxed mb-6">
                    {event.description}
                  </p>

                  {/* Map Link */}
                  <a
                    href={event.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white font-[family-name:var(--font-montserrat)] text-xs tracking-widest uppercase px-6 py-3 rounded-sm transition-all duration-300 group/btn"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    Voir sur la carte
                    <ExternalLink className="w-3 h-3 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
