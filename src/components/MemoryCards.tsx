import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { MEMORIES, Memory } from '../constants';
import { X } from 'lucide-react';

export default function MemoryCards() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const selectedMemory = MEMORIES.find(m => m.id === selectedId);

  return (
    <section className="relative min-h-screen w-full py-24 px-6">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-16 text-center"
        >
          <h2 className="font-serif text-4xl font-bold text-white text-glow md:text-6xl">
            Our Precious Moments
          </h2>
          <p className="mt-4 font-sans text-romantic-pink/60">Click on a memory to relive it</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {MEMORIES.map((memory, index) => (
            <motion.div
              key={memory.id}
              layoutId={`card-${memory.id}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              whileHover={{ y: -10, rotateY: 10, rotateX: 5 }}
              onClick={() => setSelectedId(memory.id)}
              className="group relative cursor-pointer overflow-hidden rounded-2xl glass transition-all hover:neon-border"
            >
              <div className="aspect-[3/4] w-full overflow-hidden">
                <motion.img
                  src={memory.image}
                  alt={memory.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-romantic-bg via-transparent to-transparent opacity-60" />
              </div>
              <div className="absolute bottom-0 left-0 p-6">
                <p className="text-xs font-semibold tracking-widest text-romantic-pink uppercase">{memory.date}</p>
                <h3 className="mt-2 font-serif text-xl font-bold text-white">{memory.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedId && selectedMemory && (
          <div className="fixed inset-0 z-[5000] flex items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 bg-romantic-bg/90 backdrop-blur-xl"
            />
            
            <motion.div
              layoutId={`card-${selectedId}`}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl glass neon-border"
            >
              <button
                onClick={() => setSelectedId(null)}
                className="absolute top-6 right-6 z-10 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
              >
                <X size={24} />
              </button>

              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/2">
                  <img
                    src={selectedMemory.image}
                    alt={selectedMemory.title}
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 md:w-1/2 md:p-12">
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-sm font-semibold tracking-widest text-romantic-pink uppercase"
                  >
                    {selectedMemory.date}
                  </motion.p>
                  <motion.h3
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mt-4 font-serif text-3xl font-bold text-white md:text-5xl"
                  >
                    {selectedMemory.title}
                  </motion.h3>
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="mt-6 font-sans text-lg leading-relaxed text-white/70"
                  >
                    {selectedMemory.description}
                  </motion.p>
                  
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-10"
                  >
                    <div className="h-1 w-20 bg-romantic-pink rounded-full" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
