import { useState, useEffect } from 'react';

const WEDDING_DATE = new Date('2026-03-27T15:00:00').getTime();

function getTimeLeft() {
  const now = Date.now();
  const diff = WEDDING_DATE - now;
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function TimeBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 flex items-center justify-center border border-gold/30 rounded-sm bg-white/80 backdrop-blur-sm shadow-lg shadow-gold/5">
        <span className="font-[family-name:var(--font-cormorant)] text-4xl sm:text-5xl md:text-6xl font-light text-charcoal">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="mt-3 font-[family-name:var(--font-montserrat)] text-[10px] sm:text-xs tracking-[0.3em] uppercase text-white">
        {label}
      </span>
    </div>
  );
}

export default function CountdownSection() {
  const [time, setTime] = useState(getTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="compte-a-rebours" className="py-24 relative overflow-hidden">
      {/* Background Image Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1920&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-charcoal/70 backdrop-blur-[2px]" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <p className="font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.5em] uppercase text-gold-light mb-4">
          Le grand jour approche
        </p>
        <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl text-white mb-4 italic">
          Compte à Rebours
        </h2>
        <div className="ornament-divider text-gold-light mb-12">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>

        <div className="flex justify-center gap-4 sm:gap-6 md:gap-8">
          <TimeBox value={time.days} label="Jours" />
          <TimeBox value={time.hours} label="Heures" />
          <TimeBox value={time.minutes} label="Minutes" />
          <TimeBox value={time.seconds} label="Secondes" />
        </div>

        <p className="mt-12 font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl text-white/80 italic">
          "L'amour ne se voit pas avec les yeux, mais avec l'âme."
        </p>
        <p className="mt-2 font-[family-name:var(--font-montserrat)] text-xs text-gold-light tracking-wider">
          — William Shakespeare
        </p>
      </div>
    </section>
  );
}

