import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Link } from 'react-scroll';
import { FiDownload, FiArrowDown } from 'react-icons/fi';
import { personalInfo } from '../data/resumeData';
import { useMemo } from 'react';

// Floating particles config
function useParticles(count) {
  return useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 15 + 10,
        delay: Math.random() * 5,
      })),
    [count]
  );
}

export default function Hero() {
  const particles = useParticles(30);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-grid scanline overflow-hidden"
    >
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          animate={{ x: [0, 30, -20, 0], y: [0, -25, 15, 0], scale: [1, 1.1, 0.95, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,255,65,0.06) 0%, transparent 70%)' }}
        />
        <motion.div
          animate={{ x: [0, -25, 20, 0], y: [0, 20, -30, 0], scale: [1, 0.9, 1.1, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-32 -right-32 w-[28rem] h-[28rem] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.05) 0%, transparent 70%)' }}
        />
        <motion.div
          animate={{ x: [0, 15, -15, 0], y: [0, -15, 20, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,255,65,0.03) 0%, transparent 70%)' }}
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-primary/30"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
            }}
            animate={{
              y: [0, -40, -80],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900/50 via-transparent to-dark-900 z-[2]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Terminal prompt */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary font-mono text-xs tracking-wider">
            ~/portfolio $ whoami
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-4xl sm:text-6xl md:text-7xl font-bold font-sans text-white mb-4"
        >
          {personalInfo.name}
        </motion.h1>

        {/* Typing animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="font-mono text-lg sm:text-xl md:text-2xl text-primary mb-8 h-16 flex items-center justify-center"
        >
          <span className="text-gray-500 mr-2">{'>'}</span>
          <TypeAnimation
            sequence={[
              'DevOps Engineer',
              2000,
              'Cloud Architect',
              2000,
              'CI/CD Specialist',
              2000,
              'Kubernetes Expert',
              2000,
              'Automation Enthusiast',
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="text-primary"
          />
          <span className="cursor-glow ml-1" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="text-gray-400 text-sm sm:text-base font-mono mb-10 max-w-2xl mx-auto"
        >
          {personalInfo.tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            to="projects"
            smooth
            offset={-64}
            duration={500}
            className="group px-6 py-3 bg-primary/10 border border-primary text-primary font-mono text-sm rounded-lg hover:bg-primary hover:text-dark-900 transition-all duration-300 cursor-pointer flex items-center gap-2"
          >
            <span>View My Work</span>
            <FiArrowDown className="group-hover:translate-y-0.5 transition-transform" />
          </Link>

          <a
            href={personalInfo.resumeFile}
            download
            className="group px-6 py-3 bg-dark-700 border border-dark-600 text-gray-300 font-mono text-sm rounded-lg hover:border-secondary hover:text-secondary transition-all duration-300 flex items-center gap-2"
          >
            <FiDownload className="group-hover:translate-y-0.5 transition-transform" />
            <span>Download Resume</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-gray-600 font-mono text-xs flex flex-col items-center gap-2"
        >
          <span>scroll</span>
          <FiArrowDown />
        </motion.div>
      </motion.div>
    </section>
  );
}
