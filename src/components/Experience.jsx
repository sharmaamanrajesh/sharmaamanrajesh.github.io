import { motion } from 'framer-motion';
import { experience } from '../data/resumeData';
import { FiBriefcase, FiMapPin, FiCalendar } from 'react-icons/fi';

// Parse **highlight** and ==metric== markers into styled spans
function renderBullet(text) {
  const parts = [];
  const regex = /\*\*(.+?)\*\*|==(.+?)==/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    if (match[1]) {
      parts.push(
        <span key={match.index} className="exp-highlight">{match[1]}</span>
      );
    } else if (match[2]) {
      parts.push(
        <span key={match.index} className="exp-metric">{match[2]}</span>
      );
    }
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-heading">$ history --career</p>
          <h2 className="section-title">Experience</h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-12">
          {/* Vertical line */}
          <div className="timeline-line hidden md:block" />

          <div className="space-y-12">
            {experience.map((exp, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className={`relative flex flex-col md:flex-row ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  } items-start md:items-center gap-8`}
                >
                  {/* Timeline dot */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-dark-900 z-10" />

                  {/* Mobile timeline dot */}
                  <div className="md:hidden absolute left-[20px] w-4 h-4 rounded-full bg-primary border-4 border-dark-900 z-10 top-0" />

                  {/* Content card */}
                  <div
                    className={`w-full md:w-[calc(50%-2rem)] ${
                      isLeft ? 'md:pr-0' : 'md:pl-0'
                    } pl-10 md:pl-0`}
                  >
                    <div className="terminal-window glow-border">
                      <div className="terminal-header">
                        <span className="terminal-dot bg-red-500" />
                        <span className="terminal-dot bg-yellow-500" />
                        <span className="terminal-dot bg-green-500" />
                        <span className="terminal-title">
                          {exp.company.toLowerCase()}.log
                        </span>
                      </div>
                      <div className="p-5">
                        {/* Role */}
                        <h3 className="text-lg font-bold text-white font-sans flex items-center gap-2">
                          <FiBriefcase className="text-primary text-sm" />
                          {exp.role}
                        </h3>

                        {/* Meta */}
                        <div className="flex flex-wrap gap-3 mt-2 text-xs font-mono text-gray-500">
                          <span className="flex items-center gap-1">
                            <FiCalendar />
                            {exp.period}
                          </span>
                          <span className="flex items-center gap-1">
                            <FiMapPin />
                            {exp.location}
                          </span>
                        </div>

                        {/* Bullets */}
                        <ul className="mt-4 space-y-2">
                          {exp.bullets.map((bullet, j) => (
                            <li
                              key={j}
                              className="text-sm text-gray-300 leading-relaxed flex gap-2"
                            >
                              <span className="text-primary mt-1 shrink-0">
                                ▹
                              </span>
                              <span>{renderBullet(bullet)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Spacer for the other side */}
                  <div className="hidden md:block w-[calc(50%-2rem)]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
