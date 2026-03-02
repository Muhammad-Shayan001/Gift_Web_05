import { useState, useEffect } from 'react';
import Background from './components/Background';
import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';
import Hero from './components/Hero';
import StorySection from './components/StorySection';
import MemoryCards from './components/MemoryCards';
import AnimeScenes from './components/AnimeScenes';
import LoveLetter from './components/LoveLetter';
import FinalSurprise from './components/FinalSurprise';
import MusicPlayer from './components/MusicPlayer';
import { SHERS } from './constants';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for the cinematic experience
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative min-h-screen w-full selection:bg-romantic-pink/30">
      <Loader isLoading={isLoading} />
      
      {!isLoading && (
        <>
          <CustomCursor />
          <Background />
          <MusicPlayer />
          
          <div className="relative z-10">
            <Hero />
            
            <div className="space-y-0">
              {SHERS.map((sher, index) => (
                <StorySection key={index} sher={sher} index={index} />
              ))}
            </div>
            
            <MemoryCards />
            <AnimeScenes />
            <LoveLetter />
            <FinalSurprise />
            
            <footer className="py-12 text-center text-white/30 font-sans text-sm tracking-widest uppercase">
              Made with love for you ❤️
            </footer>
          </div>
        </>
      )}
    </main>
  );
}
