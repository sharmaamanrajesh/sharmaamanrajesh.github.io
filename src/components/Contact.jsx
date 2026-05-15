import { motion } from 'framer-motion';
import { personalInfo } from '../data/resumeData';
import { FiMail, FiGithub, FiLinkedin, FiFileText } from 'react-icons/fi';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const socialLinks = [
  { icon: FiGithub, label: 'GitHub', url: personalInfo.github },
  { icon: FiLinkedin, label: 'LinkedIn', url: personalInfo.linkedin },
  { icon: FiFileText, label: 'Resume', url: personalInfo.resume },
];

export default function Contact() {
  return (
    <section id="contact" className="py-28 relative">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.p variants={fadeInUp} className="text-sm font-mono text-cyan-400 mb-3 tracking-wider uppercase">
            Get in Touch
          </motion.p>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Let&apos;s Connect
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-slate-400 max-w-xl mx-auto mb-10">
            Interested in discussing infrastructure at scale, platform engineering, or collaboration opportunities? I&apos;d love to hear from you.
          </motion.p>

          {/* Email CTA */}
          <motion.a
            variants={fadeInUp}
            href={`mailto:${personalInfo.email}`}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 0 25px rgba(0, 240, 255, 0.3)',
            }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 border border-cyan-500/30 text-cyan-300 font-heading font-semibold hover:border-cyan-400/50 transition-colors duration-300 mb-12"
          >
            <FiMail className="text-lg" />
            <span>{personalInfo.email}</span>
          </motion.a>

          {/* Social links */}
          <motion.div variants={fadeInUp} className="flex items-center justify-center gap-4">
            {socialLinks.map((link, i) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={i}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{
                    scale: 1.15,
                    borderColor: 'rgba(0, 240, 255, 0.4)',
                    boxShadow: '0 0 15px rgba(0, 240, 255, 0.15)',
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-800/50 border border-navy-600/30 text-slate-400 hover:text-cyan-300 transition-colors duration-300 font-mono text-sm"
                >
                  <Icon className="text-base" />
                  {link.label}
                </motion.a>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
