import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState, useEffect } from 'react';

export default function LoveLetter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [text, setText] = useState('');
  const [isStarted, setIsStarted] = useState(false);
  const fullText = "To my dearest wife,\n\nOn this special day, I want to tell you how much you mean to me. You are the light of my life, the beat of my heart, and the reason for my smile. Every day with you is a gift, and I am so grateful to call you mine.\n\nHappy Birthday, my love. Here's to many more years of laughter, love, and adventures together.\n\nForever yours,\nShayan";

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isStarted) {
          setIsStarted(true);
        }
      },
      { threshold: 0.5 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [isStarted]);

  useEffect(() => {
    if (isStarted) {
      let i = 0;
      const interval = setInterval(() => {
        setText(fullText.slice(0, i));
        i++;
        if (i > fullText.length) clearInterval(interval);
      }, 30);
      return () => clearInterval(interval);
    }
  }, [isStarted]);

  return (
    <motion.section
      ref={containerRef}
      style={{ opacity }}
      className="relative min-h-screen w-full flex items-center justify-center py-24 px-6"
    >
      <div className="max-w-3xl w-full">
        <div className="glass relative p-12 md:p-20 rounded-3xl overflow-hidden">
          {/* Animated Background Particles for Letter */}
          <div className="absolute inset-0 pointer-events-none opacity-20">
            {Array.from({ length: 10 }).map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -100, 0],
                  opacity: [0, 1, 0],
                  scale: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: Math.random() * 5 + 5,
                  repeat: Infinity,
                  delay: Math.random() * 5,
                }}
                className="absolute h-2 w-2 rounded-full bg-romantic-pink"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                }}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative z-10"
          >
            <h2 className="font-serif text-3xl font-bold text-romantic-pink mb-8 text-glow">A Message From My Heart</h2>
            <div className="font-serif text-xl md:text-2xl leading-relaxed text-white/90 whitespace-pre-wrap italic">
              {text}
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block h-6 w-1 bg-romantic-pink ml-1 align-middle"
              />
            </div>
          </motion.div>

          {/* Decorative Corner */}
          <div className="absolute top-0 right-0 h-32 w-32 bg-romantic-pink/10 blur-3xl rounded-full -mr-16 -mt-16" />
          <div className="absolute bottom-0 left-0 h-32 w-32 bg-romantic-purple/10 blur-3xl rounded-full -ml-16 -mb-16" />
        </div>
      </div>
    </motion.section>
  );
}
