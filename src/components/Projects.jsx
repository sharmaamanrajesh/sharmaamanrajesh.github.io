import { motion } from 'framer-motion';
import { projects } from '../data/resumeData';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const categoryColors = {
  'CI/CD': 'text-cyan-400 bg-blue-500/10 border-cyan-500/20',
  'Kubernetes': 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  'Reliability': 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  'Cloud Architecture': 'text-violet-400 bg-violet-500/10 border-violet-500/20',
  'Security': 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  'Observability': 'text-rose-400 bg-rose-500/10 border-rose-500/20',
};

function AnimatedArrow() {
  return (
    <motion.span
      animate={{ x: [0, 4, 0], opacity: [0.4, 1, 0.4] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      className="text-cyan-500/60 font-mono text-xs inline-block"
    >
      →
    </motion.span>
  );
}

function ArchitectureFlow({ flow }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 py-3">
      {flow.map((step, i) => (
        <motion.div
          key={i}
          className="flex items-center gap-1.5"
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08, duration: 0.3 }}
        >
          <motion.span
            whileHover={{ scale: 1.08, borderColor: 'rgba(0, 240, 255, 0.4)' }}
            className="px-2.5 py-1.5 text-xs font-mono rounded-md bg-navy-700/60 border border-navy-600/40 text-slate-400 whitespace-nowrap transition-colors"
          >
            {step}
          </motion.span>
          {i < flow.length - 1 && <AnimatedArrow />}
        </motion.div>
      ))}
    </div>
  );
}

function ProjectCard({ project, index }) {
  const colorClass = categoryColors[project.category] || categoryColors['CI/CD'];

  return (
    <motion.div
      variants={fadeInUp}
      whileHover={{
        borderColor: 'rgba(0, 240, 255, 0.25)',
        transition: { duration: 0.2 },
      }}
      className="group p-6 md:p-8 rounded-xl bg-navy-800/50 border border-navy-600/30 transition-all duration-300 relative overflow-hidden"
    >
      {/* Subtle glow on hover */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-cyan-500/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Header */}
      <div className="relative">
        <div className="flex flex-wrap items-start gap-3 mb-4">
          <motion.span
            whileHover={{ scale: 1.1 }}
            className={`px-2.5 py-0.5 text-xs font-mono rounded border ${colorClass}`}
          >
            {project.category}
          </motion.span>
        </div>
        <h3 className="text-xl md:text-2xl font-heading font-bold text-white mb-1 group-hover:text-cyan-50 transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-slate-500 mb-5">{project.subtitle}</p>

        {/* Problem & Solution */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <p className="text-xs font-mono text-slate-500 uppercase mb-2">Problem</p>
            <p className="text-sm text-slate-400 leading-relaxed">{project.problem}</p>
          </div>
          <div>
            <p className="text-xs font-mono text-slate-500 uppercase mb-2">Solution</p>
            <p className="text-sm text-slate-400 leading-relaxed">{project.solution}</p>
          </div>
        </div>

        {/* Architecture flow */}
        <div className="mb-6">
          <p className="text-xs font-mono text-slate-500 uppercase mb-2">Architecture</p>
          <ArchitectureFlow flow={project.architectureFlow} />
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {project.metrics.map((metric, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, borderColor: 'rgba(0, 240, 255, 0.3)' }}
              className="p-3 rounded-lg bg-navy-700/40 border border-navy-600/40 text-center transition-colors"
            >
              <div className="text-lg font-bold text-white font-mono">{metric.value}</div>
              <div className="text-xs text-slate-500">{metric.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Challenges */}
        <div className="mb-6">
          <p className="text-xs font-mono text-slate-500 uppercase mb-2">Engineering Challenges</p>
          <ul className="grid md:grid-cols-2 gap-x-6 gap-y-1.5">
            {project.challenges.map((challenge, i) => (
              <li key={i} className="text-sm text-slate-400 flex items-start gap-2">
                <span className="text-cyan-500/50 mt-1.5 flex-shrink-0">▹</span>
                {challenge}
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech, i) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              whileHover={{ scale: 1.1, color: '#00f0ff' }}
              className="px-2 py-0.5 text-xs font-mono rounded bg-navy-700/50 text-slate-500 border border-navy-600/30 transition-colors cursor-default"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.p variants={fadeInUp} className="text-sm font-mono text-cyan-400 mb-3 tracking-wider uppercase">
            Projects
          </motion.p>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Production Systems
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-slate-400 max-w-2xl mb-16">
            Real infrastructure projects built and operated in production — each one solving a specific engineering challenge at scale.
          </motion.p>

          <div className="space-y-6">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
