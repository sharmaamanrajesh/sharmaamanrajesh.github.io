import { motion } from 'framer-motion';
import { aboutText, stats, education } from '../data/resumeData';

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-heading">$ cat about.txt</p>
          <h2 className="section-title">About Me</h2>
        </motion.div>

        <div className="mt-8 space-y-8">
          {/* About text — terminal window */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="terminal-window"
          >
            <div className="terminal-header">
              <span className="terminal-dot bg-red-500" />
              <span className="terminal-dot bg-yellow-500" />
              <span className="terminal-dot bg-green-500" />
              <span className="terminal-title">about.txt</span>
            </div>
            <div className="terminal-body space-y-4 text-gray-300">
              {aboutText.map((text, i) => (
                <p key={i}>{text}</p>
              ))}

              {/* Education */}
              <div className="mt-6 pt-4 border-t border-dark-600">
                <p className="text-primary text-xs mb-2 font-mono">
                  # Education
                </p>
                <p className="text-white font-medium">
                  {education.institution}
                </p>
                <p className="text-gray-400 text-sm">
                  {education.degree} &middot; CGPA: {education.cgpa} &middot;{' '}
                  {education.period}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Stats cards — full width row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                className="terminal-window p-5 text-center glow-border"
              >
                <p className="text-2xl md:text-3xl font-bold gradient-text font-mono">
                  {stat.value}
                </p>
                <p className="text-gray-500 text-xs font-mono mt-1">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
