import { motion } from 'framer-motion';
import {
  SiKubernetes, SiDocker, SiTerraform, SiGooglecloud,
  SiJenkins, SiGithubactions, SiArgo, SiHelm, SiPrometheus, SiGrafana,
  SiElasticsearch, SiPython, SiGnubash, SiGo, SiGit, SiLinux,
  SiAnsible, SiVault, SiNginx, SiRedis, SiMysql, SiPostgresql, SiMongodb,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const categories = [
  {
    title: 'Cloud & Infrastructure',
    icon: '☁️',
    techs: [
      { name: 'AWS', icon: FaAws, color: '#FF9900' },
      { name: 'GCP', icon: SiGooglecloud, color: '#4285F4' },
      { name: 'Terraform', icon: SiTerraform, color: '#7B42BC' },
      { name: 'Ansible', icon: SiAnsible, color: '#EE0000' },
    ],
  },
  {
    title: 'Containers & Orchestration',
    icon: '🐳',
    techs: [
      { name: 'Kubernetes', icon: SiKubernetes, color: '#326CE5' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'Helm', icon: SiHelm, color: '#0F1689' },
      { name: 'ArgoCD', icon: SiArgo, color: '#EF7B4D' },
    ],
  },
  {
    title: 'CI/CD & DevOps',
    icon: '🚀',
    techs: [
      { name: 'Jenkins', icon: SiJenkins, color: '#D24939' },
      { name: 'GitHub Actions', icon: SiGithubactions, color: '#2088FF' },
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'Vault', icon: SiVault, color: '#FFEC6E' },
    ],
  },
  {
    title: 'Observability',
    icon: '📊',
    techs: [
      { name: 'Prometheus', icon: SiPrometheus, color: '#E6522C' },
      { name: 'Grafana', icon: SiGrafana, color: '#F46800' },
      { name: 'ELK Stack', icon: SiElasticsearch, color: '#005571' },
      { name: 'Nginx', icon: SiNginx, color: '#009639' },
    ],
  },
  {
    title: 'Languages & Scripting',
    icon: '💻',
    techs: [
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'Bash', icon: SiGnubash, color: '#4EAA25' },
      { name: 'Go', icon: SiGo, color: '#00ADD8' },
      { name: 'Linux', icon: SiLinux, color: '#FCC624' },
    ],
  },
  {
    title: 'Data & Storage',
    icon: '🗄️',
    techs: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'Redis', icon: SiRedis, color: '#DC382D' },
    ],
  },
];

function TechIcon({ tech, delay }) {
  const Icon = tech.icon;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, type: 'spring', stiffness: 250, damping: 15 }}
      whileHover={{
        scale: 1.2,
        rotate: [0, -5, 5, 0],
        transition: { duration: 0.3 },
      }}
      className="group/icon flex flex-col items-center gap-2 cursor-default"
    >
      <div className="relative">
        <Icon
          className="text-2xl text-slate-400 transition-colors duration-300 group-hover/icon:drop-shadow-lg"
          style={{ '--hover-color': tech.color }}
          onMouseEnter={(e) => (e.currentTarget.style.color = tech.color)}
          onMouseLeave={(e) => (e.currentTarget.style.color = '')}
        />
        {/* Glow ring on hover */}
        <motion.div
          className="absolute inset-0 rounded-full opacity-0 group-hover/icon:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${tech.color}22 0%, transparent 70%)`,
            transform: 'scale(2.5)',
          }}
        />
      </div>
      <span className="text-xs font-mono text-slate-500 group-hover/icon:text-slate-300 transition-colors">
        {tech.name}
      </span>
    </motion.div>
  );
}

export default function TechStack() {
  return (
    <section id="techstack" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.p variants={fadeInUp} className="text-sm font-mono text-cyan-400 mb-3 tracking-wider uppercase">
            Technologies
          </motion.p>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Tech Stack
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-slate-400 max-w-2xl mb-16">
            Production-tested tools and technologies across cloud, containers, CI/CD, observability, and beyond.
          </motion.p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((cat, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                whileHover={{ borderColor: 'rgba(0, 240, 255, 0.2)' }}
                className="group p-6 rounded-xl bg-navy-800/50 border border-navy-600/30 transition-colors duration-300 relative overflow-hidden"
              >
                <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-lg">{cat.icon}</span>
                  <h3 className="text-sm font-heading font-semibold text-white">{cat.title}</h3>
                </div>
                <div className="grid grid-cols-4 gap-4">
                  {cat.techs.map((tech, j) => (
                    <TechIcon key={tech.name} tech={tech} delay={i * 0.05 + j * 0.05} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
