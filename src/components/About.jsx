import { motion } from 'framer-motion';
import { personalInfo, aboutText, education } from '../data/resumeData';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function About() {
  return (
    <section id="about" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.p variants={fadeInUp} className="text-sm font-mono text-cyan-400 mb-3 tracking-wider uppercase">
            About
          </motion.p>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-white mb-10">
            Background
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-10">
            {/* Bio */}
            <div className="md:col-span-2 space-y-4">
              {aboutText.map((para, i) => (
                <motion.p
                  key={i}
                  variants={fadeInUp}
                  className="text-slate-400 leading-relaxed"
                >
                  {para}
                </motion.p>
              ))}
            </div>

            {/* Quick info */}
            <motion.div variants={fadeInUp} className="space-y-6">
              <div className="p-5 rounded-xl bg-navy-800/50 border border-navy-600/30">
                <p className="text-xs font-mono text-slate-500 uppercase mb-3">Education</p>
                <p className="text-sm font-medium text-white">{education.degree}</p>
                <p className="text-sm text-slate-400">{education.institution}</p>
                <p className="text-xs text-slate-500 mt-1">CGPA: {education.cgpa} · {education.period}</p>
              </div>

              <div className="p-5 rounded-xl bg-navy-800/50 border border-navy-600/30">
                <p className="text-xs font-mono text-slate-500 uppercase mb-3">Connect</p>
                <div className="space-y-2">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="block text-sm text-slate-400 hover:text-cyan-400 transition-colors truncate"
                  >
                    {personalInfo.email}
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm text-slate-400 hover:text-cyan-400 transition-colors"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
