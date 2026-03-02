import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Sher } from '../constants';

export default function StorySection({ sher, index }: { sher: Sher; index: number; key?: any }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [100, 0, 0, -100]);
  const blur = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [10, 0, 0, 10]);

  return (
    <motion.section
      ref={containerRef}
      style={{ opacity, scale, y, filter: `blur(${blur}px)` }}
      className="relative flex min-h-screen w-full items-center justify-center px-6 py-20"
    >
      <div className="max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="glass relative p-12 md:p-20"
        >
          {/* Urdu Sher */}
          <div className="mb-12">
            <h2 className="font-urdu text-4xl leading-relaxed text-romantic-pink md:text-6xl md:leading-loose">
              {sher.urdu.split('\n').map((line, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.5, duration: 1 }}
                  className="block"
                >
                  {line}
                </motion.span>
              ))}
            </h2>
          </div>

          {/* Translation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="border-t border-white/10 pt-8"
          >
            <p className="font-serif text-xl italic text-white/70 md:text-2xl">
              "{sher.translation}"
            </p>
          </motion.div>

          {/* Decorative Elements */}
          <div className="absolute -top-4 -left-4 h-12 w-12 border-t-2 border-l-2 border-romantic-pink/50" />
          <div className="absolute -bottom-4 -right-4 h-12 w-12 border-b-2 border-r-2 border-romantic-pink/50" />
        </motion.div>
      </div>
    </motion.section>
  );
}
