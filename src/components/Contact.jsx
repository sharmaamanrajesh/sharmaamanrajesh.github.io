import { motion } from 'framer-motion';
import { personalInfo } from '../data/resumeData';
import {
  FiGithub, FiLinkedin, FiMail, FiPhone, FiCode,
} from 'react-icons/fi';

const socialLinks = [
  {
    name: 'GitHub',
    icon: FiGithub,
    href: personalInfo.github,
    color: 'hover:text-white',
  },
  {
    name: 'LinkedIn',
    icon: FiLinkedin,
    href: personalInfo.linkedin,
    color: 'hover:text-blue-400',
  },
  {
    name: 'LeetCode',
    icon: FiCode,
    href: personalInfo.leetcode,
    color: 'hover:text-yellow-400',
  },
  {
    name: 'Email',
    icon: FiMail,
    href: `mailto:${personalInfo.email}`,
    color: 'hover:text-primary',
  },
  {
    name: 'Phone',
    icon: FiPhone,
    href: `tel:${personalInfo.phone}`,
    color: 'hover:text-secondary',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-800/50">
      <div className="max-w-3xl mx-auto text-center">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-heading">$ ping aman --connect</p>
          <h2 className="section-title">Get In Touch</h2>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-gray-400 text-base mt-4 mb-10 max-w-lg mx-auto"
        >
          I'm always open to discussing DevOps, cloud architecture, or
          interesting opportunities. Feel free to reach out!
        </motion.p>

        {/* Terminal card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="terminal-window glow-border max-w-md mx-auto"
        >
          <div className="terminal-header">
            <span className="terminal-dot bg-red-500" />
            <span className="terminal-dot bg-yellow-500" />
            <span className="terminal-dot bg-green-500" />
            <span className="terminal-title">contact.sh</span>
          </div>
          <div className="terminal-body text-left space-y-3">
            <p>
              <span className="text-gray-500">$</span>{' '}
              <span className="text-primary">echo</span>{' '}
              <span className="text-gray-300">$EMAIL</span>
            </p>
            <p className="text-secondary pl-4">{personalInfo.email}</p>

            <p>
              <span className="text-gray-500">$</span>{' '}
              <span className="text-primary">echo</span>{' '}
              <span className="text-gray-300">$PHONE</span>
            </p>
            <p className="text-secondary pl-4">{personalInfo.phone}</p>

            <p>
              <span className="text-gray-500">$</span>{' '}
              <span className="text-primary">echo</span>{' '}
              <span className="text-gray-300">"Let's connect!"</span>
            </p>
          </div>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex justify-center gap-6 mt-10"
        >
          {socialLinks.map((link) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.name}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className={`w-12 h-12 rounded-lg bg-dark-700 border border-dark-600 flex items-center justify-center text-gray-400 ${link.color} transition-colors`}
                title={link.name}
              >
                <Icon size={20} />
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
