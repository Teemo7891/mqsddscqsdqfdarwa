import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CountdownSection from './components/CountdownSection';
import CeremonySection from './components/CeremonySection';
import Footer from './components/Footer';
import WelcomeScreen from './components/WelcomeScreen';

export function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [mountMain, setMountMain] = useState(false);

  const handleEnter = () => {
    setMountMain(true);
    // Allow the welcome screen to fade out before destroying it
    setTimeout(() => {
      setShowWelcome(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-cream overflow-x-hidden">
      {showWelcome && <WelcomeScreen onEnter={handleEnter} />}
      
      {mountMain && (
        <>
          <Navbar />
          <HeroSection />
          <CountdownSection />
          <CeremonySection />
          <Footer />
        </>
      )}
    </div>
  );
}
