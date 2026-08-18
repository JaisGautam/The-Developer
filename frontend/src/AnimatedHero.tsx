import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const slides = [
  { title: "The Himalayas", desc: "Security as Strong as Stone", img: "himalayas.jpg" },
  { title: "River Ganga", desc: "Data Flows Infinitely", img: "ganga.jpg" },
  { title: "Ancient Wisdom", desc: "Architected for Eternity", img: "temple.jpg" }
];

export const AnimatedHero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((prev) => (prev + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ height: '80vh', overflow: 'hidden', position: 'relative' }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          style={{ width: '100%', height: '100%', background: `url(${slides[index].img}) center/cover` }}
        >
          <div style={{ background: 'rgba(0,0,0,0.6)', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
            <h1 style={{ fontSize: '4rem', color: '#FF9933' }}>{slides[index].title}</h1>
            <p style={{ color: '#fff', fontSize: '1.5rem' }}>{slides[index].desc}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};