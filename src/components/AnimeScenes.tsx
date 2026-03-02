import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

const SCENES = [
  {
    id: 1,
    image: "https://picsum.photos/seed/anime1/1920/1080",
    title: "Under the Starlit Sky",
    description: "Every moment with you feels like a dream come true."
  },
  {
    id: 2,
    image: "https://picsum.photos/seed/anime2/1920/1080",
    title: "A Quiet Afternoon",
    description: "Finding peace in your presence, always."
  },
  {
    id: 3,
    image: "https://picsum.photos/seed/anime3/1920/1080",
    title: "Forever and Always",
    description: "Our story is just beginning, my love."
  }
];

export default function AnimeScenes() {
  return (
    <section className="relative w-full py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-16 text-center"
        >
          <h2 className="font-serif text-4xl font-bold text-white text-glow md:text-6xl">
            Cinematic Love
          </h2>
          <p className="mt-4 font-sans text-romantic-pink/60 uppercase tracking-widest">A visual journey of us</p>
        </motion.div>

        <div className="space-y-32">
          {SCENES.map((scene, index) => (
            <SceneCard key={scene.id} scene={scene} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SceneCard({ scene, index }: { scene: any; index: number; key?: any }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const x = useTransform(scrollYProgress, [0, 0.5, 1], [index % 2 === 0 ? -50 : 50, 0, index % 2 === 0 ? 50 : -50]);

  return (
    <motion.div
      ref={containerRef}
      style={{ opacity }}
      className={`flex flex-col items-center gap-12 md:flex-row ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
    >
      <div className="relative w-full overflow-hidden rounded-3xl glass neon-border md:w-2/3">
        <motion.div style={{ scale }} className="aspect-video w-full overflow-hidden">
          <img
            src={scene.image}
            alt={scene.title}
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-romantic-bg/60 to-transparent" />
      </div>

      <motion.div style={{ x }} className="w-full text-center md:w-1/3 md:text-left">
        <h3 className="font-serif text-3xl font-bold text-white md:text-5xl">{scene.title}</h3>
        <p className="mt-6 font-sans text-lg leading-relaxed text-white/70">
          {scene.description}
        </p>
        <div className="mt-8 flex justify-center md:justify-start">
          <div className="h-1 w-12 bg-romantic-pink rounded-full" />
        </div>
      </motion.div>
    </motion.div>
  );
}
