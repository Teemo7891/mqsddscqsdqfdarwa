import { ChevronDown } from 'lucide-react';

const petals = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: `-${Math.random() * 12}s`, // Negative delay starts the animation immediately but at different points
  duration: `${6 + Math.random() * 8}s`,
  size: 8 + Math.random() * 16,
  opacity: 0.15 + Math.random() * 0.45,
}));

export default function HeroSection() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-charcoal/40 to-charcoal/70" />

      {/* Floating Petals */}
      {petals.map((p) => (
        <div
          key={p.id}
          className="absolute animate-petal-fall pointer-events-none"
          style={{
            left: p.left,
            top: '-5%',
            animationDelay: p.delay,
            animationDuration: p.duration,
            opacity: p.opacity,
          }}
        >
          <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="#F4C7C3">
            <path d="M12 2C9 6 4 9 4 13c0 4.4 3.6 8 8 8s8-3.6 8-8c0-4-5-7-8-11z" />
          </svg>
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Small top text */}
        <p className="font-[family-name:var(--font-montserrat)] text-gold-light text-xs tracking-[0.4em] uppercase mb-6 animate-fade-in-up">
          Nous avons le plaisir de vous inviter au mariage de
        </p>

        {/* Names */}
        <h1 className="font-[family-name:var(--font-script)] text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-white mb-2 animate-fade-in-up leading-tight">
          Sophia
        </h1>
        <div className="flex items-center justify-center gap-4 my-3 animate-fade-in-up">
          <span className="h-px w-16 bg-gold-light/60" />
          <span className="font-[family-name:var(--font-cormorant)] text-gold-light text-3xl italic">&</span>
          <span className="h-px w-16 bg-gold-light/60" />
        </div>
        <h1 className="font-[family-name:var(--font-script)] text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-white mb-8 animate-fade-in-up leading-tight">
          Mohammed
        </h1>

        {/* Date */}
        <div className="animate-fade-in-up">
          <div className="inline-block border border-gold/40 px-8 py-4 backdrop-blur-sm bg-white/5 rounded-sm">
            <p className="font-[family-name:var(--font-cormorant)] text-white text-xl sm:text-2xl md:text-3xl tracking-wider">
              27 Mars 2026
            </p>
            <p className="font-[family-name:var(--font-montserrat)] text-gold-light text-xs tracking-[0.3em] mt-2 uppercase">
              Salle des fêtes • La providence , Oujda
            </p>
          </div>
        </div>


      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-pulse-soft">
        <a href="#compte-a-rebours" className="flex flex-col items-center text-white/60 hover:text-white transition-colors">
          <span className="text-xs font-[family-name:var(--font-montserrat)] tracking-widest uppercase mb-2">Découvrir</span>
          <ChevronDown className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
}
