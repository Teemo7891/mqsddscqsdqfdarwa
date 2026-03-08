import { useState } from 'react';
import { Heart } from 'lucide-react';

interface WelcomeScreenProps {
  onEnter: () => void;
}

export default function WelcomeScreen({ onEnter }: WelcomeScreenProps) {
  const [isFading, setIsFading] = useState(false);

  const handleEnter = () => {
    setIsFading(true);
    setTimeout(onEnter, 50); // Small delay to let React process before starting heavy renders
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-all duration-1000 ease-in-out ${
        isFading ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-charcoal/90 backdrop-blur-sm" />

      {/* Content */}
      <div 
        className="relative z-10 text-center px-6 flex flex-col items-center cursor-pointer w-full h-full justify-center" 
        onClick={handleEnter}
      >
        <p 
          className="font-[family-name:var(--font-montserrat)] text-gold-light text-[10px] sm:text-xs tracking-[0.5em] uppercase mb-8 animate-fade-in-up opacity-0" 
          style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}
        >
          Bienvenue au mariage de
        </p>
        
        <h1 
          className="font-[family-name:var(--font-script)] text-5xl sm:text-7xl md:text-8xl text-white mb-12 animate-fade-in-up opacity-0"
          style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}
        >
          Sophia & Mohammed
        </h1>
        
        <button
          onClick={handleEnter}
          className="group flex flex-col items-center gap-6 animate-fade-in-up opacity-0"
          style={{ animationDelay: '1s', animationFillMode: 'forwards' }}
        >
          <div className="relative w-24 h-24 rounded-full border-2 border-gold flex items-center justify-center animate-pulse-ring group-hover:bg-gold/10 group-hover:scale-110 transition-all duration-500">
            <Heart className="w-10 h-10 text-gold-light group-hover:text-white transition-colors fill-current drop-shadow-lg" />
            
            {/* Inner subtle glow */}
            <div className="absolute inset-0 rounded-full bg-gold/10 blur-md pointer-events-none" />
          </div>
          <span className="font-[family-name:var(--font-montserrat)] text-gold-light text-xs tracking-[0.4em] uppercase group-hover:text-white transition-colors duration-500 font-medium">
            Entrer
          </span>
        </button>
      </div>
    </div>
  );
}
