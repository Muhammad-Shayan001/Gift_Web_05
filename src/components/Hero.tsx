import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

export default function Hero() {
  const [text, setText] = useState('');
  const fullText = "Happy Birthday, My Beloved";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8, filter: 'blur(20px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="text-center"
      >
        <motion.div
          animate={{
            y: [0, -10, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="mb-6 flex justify-center"
        >
          <Heart className="h-16 w-16 fill-romantic-pink text-romantic-pink drop-shadow-[0_0_15px_rgba(255,126,179,0.5)]" />
        </motion.div>

        <h1 className="font-serif text-5xl md:text-8xl font-bold tracking-tighter text-white text-glow">
          {text}
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="inline-block h-12 w-1 bg-romantic-pink ml-2 align-middle md:h-20"
          />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="mt-6 font-serif text-xl italic text-romantic-pink/80 md:text-2xl"
        >
          A journey through our love, just for you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5 }}
          className="mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(255, 126, 179, 0.6)' }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: ['0 0 10px rgba(255, 126, 179, 0.3)', '0 0 20px rgba(255, 126, 179, 0.6)', '0 0 10px rgba(255, 126, 179, 0.3)'],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            onClick={() => {
              window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
            }}
            className="glass rounded-full px-8 py-4 font-sans font-semibold tracking-widest text-white transition-all hover:bg-romantic-pink/20"
          >
            SCROLL TO BEGIN
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              opacity: 0, 
              x: Math.random() * 100 - 50 + '%', 
              y: Math.random() * 100 - 50 + '%' 
            }}
            animate={{ 
              opacity: [0, 0.2, 0],
              scale: [0.5, 1.2, 0.5],
              rotate: [0, 360],
            }}
            transition={{ 
              duration: Math.random() * 5 + 5, 
              repeat: Infinity, 
              delay: Math.random() * 5 
            }}
            className="absolute h-2 w-2 rounded-full bg-romantic-pink blur-[1px]"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>
    </section>
  );
}
