import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Link } from 'react-scroll';
import { FiDownload, FiMail } from 'react-icons/fi';
import { personalInfo, credibilityBadges } from '../data/resumeData';
import NetworkBackground from './NetworkBackground';

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.6 } },
};

const badgePop = {
  hidden: { opacity: 0, scale: 0.5, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: { type: 'spring', stiffness: 200, damping: 15 },
  },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-circuit-grid overflow-hidden"
    >
      <NetworkBackground />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900/60 via-transparent to-navy-900 z-[1]" />
      <motion.div
        animate={{ x: [0, 20, -10, 0], y: [0, -15, 10, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -15, 20, 0], y: [0, 10, -20, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Terminal prompt */}
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-sm font-mono text-cyan-400 mb-6 tracking-wider"
        >
          ~/whoami<span className="inline-block w-1.5 h-4 ml-1 bg-cyan-400 animate-pulse align-text-bottom" />
        </motion.p>

        {/* Name with gradient reveal */}
        <motion.h1
          initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 leading-tight tracking-tight"
        >
          {personalInfo.name}
        </motion.h1>

        {/* Typing animation for role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-lg md:text-xl text-slate-400 font-light mb-4 tracking-wide h-8"
        >
          <TypeAnimation
            sequence={[
              'DevOps Engineer',
              2000,
              'Platform Engineering',
              2000,
              'Cloud Infrastructure',
              2000,
              'Site Reliability Engineering',
              2000,
            ]}
            wrapper="span"
            speed={40}
            repeat={Infinity}
            className="font-mono text-cyan-400/80"
          />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-base md:text-lg text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {personalInfo.tagline}
        </motion.p>

        {/* CTA buttons with hover effects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-14"
        >
          <Link
            to="projects"
            smooth
            offset={-64}
            duration={500}
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(0, 240, 255, 0.3)' }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-medium cursor-pointer transition-colors"
            >
              View Projects
            </motion.button>
          </Link>
          <motion.a
            href={personalInfo.resumeFile}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, borderColor: 'rgba(0, 240, 255, 0.5)' }}
            whileTap={{ scale: 0.97 }}
            className="px-6 py-2.5 rounded-lg border border-navy-600/50 text-slate-300 text-sm font-medium flex items-center gap-2 transition-colors"
          >
            <FiDownload className="w-4 h-4" />
            Resume
          </motion.a>
          <Link
            to="contact"
            smooth
            offset={-64}
            duration={500}
          >
            <motion.button
              whileHover={{ scale: 1.05, borderColor: 'rgba(0, 240, 255, 0.5)' }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-2.5 rounded-lg border border-navy-600/50 text-slate-300 text-sm font-medium flex items-center gap-2 cursor-pointer transition-colors"
            >
              <FiMail className="w-4 h-4" />
              Contact
            </motion.button>
          </Link>
        </motion.div>

        {/* Credibility badges — staggered pop-in */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap items-center justify-center gap-3"
        >
          {credibilityBadges.map((badge) => (
            <motion.span
              key={badge}
              variants={badgePop}
              whileHover={{
                scale: 1.1,
                borderColor: 'rgba(0, 240, 255, 0.5)',
                color: '#00f0ff',
              }}
              className="px-3 py-1 text-xs font-mono rounded-full border border-navy-600/40 text-slate-500 bg-navy-800/50 transition-colors cursor-default"
            >
              {badge}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.5 }, y: { duration: 2, repeat: Infinity, ease: 'easeInOut' } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-5 h-8 rounded-full border border-navy-600/50 flex items-start justify-center p-1.5">
          <motion.div
            animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-0.5 h-2 bg-cyan-400 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
