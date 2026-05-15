import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { experience, education } from '../data/resumeData';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function TimelineDot({ delay = 0 }) {
  return (
    <div className="relative flex-shrink-0">
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay, type: 'spring', stiffness: 300, damping: 15 }}
        className="w-4 h-4 rounded-full bg-cyan-500 border-4 border-navy-900 z-10 relative"
      />
      <motion.div
        animate={{ scale: [1, 1.8, 1], opacity: [0.4, 0, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, delay: delay + 0.5 }}
        className="absolute inset-0 w-4 h-4 rounded-full bg-cyan-400"
      />
    </div>
  );
}

function AnimatedTimelineLine() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 80%', 'end 20%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });

  return (
    <div ref={ref} className="absolute left-[7px] top-0 bottom-0 w-0.5 bg-navy-700/50">
      <motion.div
        style={{ scaleY, transformOrigin: 'top' }}
        className="w-full h-full bg-gradient-to-b from-cyan-500 to-emerald-500"
      />
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-28 relative">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.p variants={fadeInUp} className="text-sm font-mono text-cyan-400 mb-3 tracking-wider uppercase">
            Career
          </motion.p>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Experience
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-slate-400 max-w-2xl mb-16">
            Progressive infrastructure roles — from automating CI/CD to leading platform engineering at scale.
          </motion.p>

          {/* Timeline */}
          <div className="relative pl-8">
            <AnimatedTimelineLine />
            {experience.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative mb-12 last:mb-0"
              >
                <div className="absolute -left-8 top-1">
                  <TimelineDot delay={i * 0.1} />
                </div>

                <motion.div
                  whileHover={{ borderColor: 'rgba(0, 240, 255, 0.2)' }}
                  className="p-6 rounded-xl bg-navy-800/50 border border-navy-600/30 transition-colors duration-300"
                >
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
                    <h3 className="text-lg font-heading font-bold text-white">{exp.role}</h3>
                    <span className="text-sm text-cyan-400 font-mono">@ {exp.company}</span>
                  </div>
                  <p className="text-xs font-mono text-slate-500 mb-4">{exp.period} · {exp.location}</p>
                  <ul className="space-y-2">
                    {exp.highlights.map((h, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 + j * 0.05, duration: 0.3 }}
                        className="text-sm text-slate-400 flex items-start gap-2"
                      >
                        <span className="text-cyan-500/50 mt-1 flex-shrink-0">▹</span>
                        {h}
                      </motion.li>
                    ))}
                  </ul>
                  {exp.technologies && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-xs font-mono rounded bg-navy-700/50 text-slate-500 border border-navy-600/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Education */}
          <motion.div variants={fadeInUp} className="mt-20">
            <h3 className="text-xl font-heading font-bold text-white mb-6">Education</h3>
            <motion.div
              whileHover={{ borderColor: 'rgba(0, 240, 255, 0.2)' }}
              className="p-5 rounded-xl bg-navy-800/50 border border-navy-600/30 transition-colors duration-300"
            >
              <h4 className="text-base font-heading font-semibold text-white">{education.degree}</h4>
              <p className="text-sm text-cyan-400 font-mono">{education.institution}</p>
              <p className="text-xs text-slate-500 font-mono mt-1">{education.period} · CGPA: {education.cgpa}</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
