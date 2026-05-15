import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

const bootLines = [
  { text: 'BIOS v3.14 — DevOps Terminal OS', delay: 0 },
  { text: 'Loading kernel modules...', delay: 200 },
  { text: '[  OK  ] Mounted /dev/skills', delay: 400 },
  { text: '[  OK  ] Started experience.service', delay: 600 },
  { text: '[  OK  ] Initialized cloud-platform (aws, gcp)', delay: 800 },
  { text: '[  OK  ] CI/CD pipeline ready', delay: 1000 },
  { text: '[  OK  ] Portfolio loaded successfully', delay: 1200 },
  { text: '', delay: 1500 },
  { text: 'Welcome, visitor. Initializing portfolio...', delay: 1600 },
];

function BootSequence({ onComplete }) {
  const [visibleLines, setVisibleLines] = useState([]);

  useEffect(() => {
    const timers = bootLines.map((line, i) =>
      setTimeout(() => {
        setVisibleLines((prev) => [...prev, line.text]);
        if (i === bootLines.length - 1) {
          setTimeout(onComplete, 600);
        }
      }, line.delay)
    );
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] bg-dark-900 flex items-center justify-center"
    >
      <div className="max-w-xl w-full px-6">
        <div className="font-mono text-sm space-y-1">
          {visibleLines.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.15 }}
              className={
                line.startsWith('[  OK  ]')
                  ? 'text-primary'
                  : line.startsWith('Welcome')
                  ? 'text-secondary'
                  : 'text-gray-500'
              }
            >
              {line}
            </motion.p>
          ))}
          {visibleLines.length < bootLines.length && (
            <span className="inline-block w-2 h-4 bg-primary animate-blink" />
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [booting, setBooting] = useState(true);

  return (
    <>
      <AnimatePresence>
        {booting && <BootSequence onComplete={() => setBooting(false)} />}
      </AnimatePresence>

      {!booting && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <CustomCursor />
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Contact />
          </main>
          <Footer />
        </motion.div>
      )}
    </>
  );
}
