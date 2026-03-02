import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import confetti from 'canvas-confetti';
import { Gift, Heart } from 'lucide-react';

export default function FinalSurprise() {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    
    // Confetti Explosion
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 10000 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center py-24 px-6 overflow-hidden">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="gift"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 2, filter: 'blur(20px)' }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              animate={{
                y: [0, -20, 0],
                rotate: [0, 5, -5, 0],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="mb-12 flex justify-center"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-romantic-pink/30 blur-3xl rounded-full" />
                <Gift className="h-32 w-32 text-romantic-pink drop-shadow-[0_0_20px_rgba(255,126,179,0.8)]" />
              </div>
            </motion.div>

            <h2 className="font-serif text-4xl md:text-6xl font-bold text-white mb-8 text-glow">
              One Last Surprise...
            </h2>

            <motion.button
              whileHover={{ scale: 1.1, boxShadow: '0 0 30px rgba(255, 126, 179, 0.8)' }}
              whileTap={{ scale: 0.9 }}
              onClick={handleOpen}
              className="px-12 py-6 bg-romantic-pink text-romantic-bg font-sans font-bold text-xl rounded-full tracking-widest shadow-[0_0_20px_rgba(255,126,179,0.5)] transition-all"
            >
              OPEN YOUR GIFT 🎁
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="message"
            initial={{ opacity: 0, scale: 0.5, filter: 'blur(20px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="text-center relative z-10"
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mb-8 flex justify-center"
            >
              <Heart className="h-24 w-24 fill-romantic-pink text-romantic-pink drop-shadow-[0_0_30px_rgba(255,126,179,1)]" />
            </motion.div>

            <h1 className="font-serif text-6xl md:text-9xl font-bold text-white text-glow leading-tight">
              Happy Birthday <br />
              <span className="text-romantic-pink italic">My Love ❤️</span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 1 }}
              className="mt-12 font-serif text-2xl md:text-4xl italic text-white/80"
            >
              You Are My Everything.
            </motion.p>

            {/* Rising Hearts */}
            <div className="absolute inset-0 pointer-events-none -z-10">
              {Array.from({ length: 30 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 200, x: Math.random() * 400 - 200, opacity: 0 }}
                  animate={{ 
                    y: -1000, 
                    opacity: [0, 1, 0],
                    scale: [0.5, 1.5, 0.5],
                  }}
                  transition={{ 
                    duration: Math.random() * 5 + 5, 
                    repeat: Infinity, 
                    delay: Math.random() * 5 
                  }}
                  className="absolute text-romantic-pink"
                >
                  ❤️
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
