import { motion } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const DiagramNode = ({ children, type = 'default', delay = 0 }) => {
  const colors = {
    default: 'border-slate-700 bg-navy-700/60 text-slate-300',
    primary: 'border-cyan-500/40 bg-blue-500/10 text-cyan-300',
    success: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    warning: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
    accent: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300',
  };
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, type: 'spring', stiffness: 200, damping: 15 }}
      whileHover={{
        scale: 1.1,
        boxShadow: type === 'primary' || type === 'accent'
          ? '0 0 15px rgba(0, 240, 255, 0.2)'
          : type === 'success'
          ? '0 0 15px rgba(16, 185, 129, 0.2)'
          : type === 'warning'
          ? '0 0 15px rgba(245, 158, 11, 0.2)'
          : '0 0 10px rgba(100, 116, 139, 0.15)',
      }}
      className={`px-3 py-2 rounded-lg border text-xs font-mono text-center cursor-default ${colors[type]}`}
    >
      {children}
    </motion.div>
  );
};

const AnimatedArrow = ({ direction = 'right', delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className={`flex items-center justify-center text-slate-600 ${direction === 'down' ? 'py-1' : 'px-1'}`}
  >
    <motion.span
      animate={
        direction === 'down'
          ? { y: [0, 3, 0], opacity: [0.4, 1, 0.4] }
          : { x: [0, 3, 0], opacity: [0.4, 1, 0.4] }
      }
      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      className="font-mono text-sm text-cyan-500/50"
    >
      {direction === 'down' ? '↓' : '→'}
    </motion.span>
  </motion.div>
);

const architectures = [
  {
    title: 'CI/CD Pipeline Architecture',
    description: 'End-to-end automated deployment pipeline from code push to production',
    diagram: (
      <div className="space-y-4">
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <DiagramNode type="primary" delay={0}>GitHub Push</DiagramNode>
          <AnimatedArrow delay={0.05} />
          <DiagramNode type="default" delay={0.1}>Jenkins Build</DiagramNode>
          <AnimatedArrow delay={0.15} />
          <DiagramNode type="warning" delay={0.2}>SAST/SCA Scan</DiagramNode>
          <AnimatedArrow delay={0.25} />
          <DiagramNode type="default" delay={0.3}>Docker Build</DiagramNode>
          <AnimatedArrow delay={0.35} />
          <DiagramNode type="accent" delay={0.4}>JFrog Registry</DiagramNode>
        </div>
        <div className="flex justify-center"><AnimatedArrow direction="down" delay={0.45} /></div>
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <DiagramNode type="success" delay={0.5}>K8s Rolling Deploy</DiagramNode>
          <AnimatedArrow delay={0.55} />
          <DiagramNode type="accent" delay={0.6}>Health Checks</DiagramNode>
          <AnimatedArrow delay={0.65} />
          <DiagramNode type="success" delay={0.7}>Production ✓</DiagramNode>
        </div>
      </div>
    ),
  },
  {
    title: 'Kubernetes Infrastructure',
    description: 'Multi-cluster container orchestration across AWS EKS and GCP GKE',
    diagram: (
      <div className="space-y-4">
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <DiagramNode type="primary" delay={0}>Terraform</DiagramNode>
          <AnimatedArrow delay={0.05} />
          <DiagramNode type="accent" delay={0.1}>VPC / Networking</DiagramNode>
          <AnimatedArrow delay={0.15} />
          <DiagramNode type="success" delay={0.2}>EKS / GKE</DiagramNode>
        </div>
        <div className="flex justify-center"><AnimatedArrow direction="down" delay={0.25} /></div>
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <DiagramNode type="default" delay={0.3}>Helm Charts</DiagramNode>
          <AnimatedArrow delay={0.35} />
          <DiagramNode type="warning" delay={0.4}>ArgoCD GitOps</DiagramNode>
          <AnimatedArrow delay={0.45} />
          <DiagramNode type="default" delay={0.5}>Workloads</DiagramNode>
        </div>
        <div className="flex justify-center"><AnimatedArrow direction="down" delay={0.55} /></div>
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <DiagramNode type="accent" delay={0.6}>HPA Autoscaling</DiagramNode>
          <AnimatedArrow delay={0.65} />
          <DiagramNode type="success" delay={0.7}>Rolling Updates</DiagramNode>
          <AnimatedArrow delay={0.75} />
          <DiagramNode type="primary" delay={0.8}>Zero Downtime</DiagramNode>
        </div>
      </div>
    ),
  },
  {
    title: 'Observability Pipeline',
    description: 'Full-stack monitoring with metrics, logs, and alerting',
    diagram: (
      <div className="space-y-4">
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <DiagramNode type="default" delay={0}>Application</DiagramNode>
          <DiagramNode type="default" delay={0.05}>Infrastructure</DiagramNode>
          <DiagramNode type="default" delay={0.1}>Kubernetes</DiagramNode>
        </div>
        <div className="flex justify-center"><AnimatedArrow direction="down" delay={0.15} /></div>
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <DiagramNode type="accent" delay={0.2}>Prometheus</DiagramNode>
          <AnimatedArrow delay={0.25} />
          <DiagramNode type="primary" delay={0.3}>Grafana</DiagramNode>
          <AnimatedArrow delay={0.35} />
          <DiagramNode type="warning" delay={0.4}>PagerDuty</DiagramNode>
        </div>
        <div className="flex justify-center"><AnimatedArrow direction="down" delay={0.45} /></div>
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <DiagramNode type="success" delay={0.5}>Dashboards</DiagramNode>
          <AnimatedArrow delay={0.55} />
          <DiagramNode type="success" delay={0.6}>Alerts</DiagramNode>
          <AnimatedArrow delay={0.65} />
          <DiagramNode type="success" delay={0.7}>Runbooks</DiagramNode>
        </div>
      </div>
    ),
  },
  {
    title: 'Cloud Security Layers',
    description: 'Defense-in-depth security across cloud infrastructure',
    diagram: (
      <div className="space-y-4">
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <DiagramNode type="warning" delay={0}>WAF / Firewall</DiagramNode>
          <AnimatedArrow delay={0.05} />
          <DiagramNode type="warning" delay={0.1}>TLS Termination</DiagramNode>
        </div>
        <div className="flex justify-center"><AnimatedArrow direction="down" delay={0.15} /></div>
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <DiagramNode type="primary" delay={0.2}>IAM / RBAC</DiagramNode>
          <AnimatedArrow delay={0.25} />
          <DiagramNode type="primary" delay={0.3}>Service Accounts</DiagramNode>
          <AnimatedArrow delay={0.35} />
          <DiagramNode type="primary" delay={0.4}>LDAP SSO</DiagramNode>
        </div>
        <div className="flex justify-center"><AnimatedArrow direction="down" delay={0.45} /></div>
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <DiagramNode type="accent" delay={0.5}>SAST/SCA Scanning</DiagramNode>
          <AnimatedArrow delay={0.55} />
          <DiagramNode type="accent" delay={0.6}>Wiz Cloud Security</DiagramNode>
          <AnimatedArrow delay={0.65} />
          <DiagramNode type="accent" delay={0.7}>Vuln Management</DiagramNode>
        </div>
      </div>
    ),
  },
];

export default function Architecture() {
  return (
    <section id="architecture" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.p variants={fadeInUp} className="text-sm font-mono text-cyan-400 mb-3 tracking-wider uppercase">
            System Design
          </motion.p>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Architecture Overview
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-slate-400 max-w-2xl mb-16">
            Production systems I&apos;ve designed, built, and operated — from CI/CD pipelines to observability stacks.
          </motion.p>

          <div className="grid md:grid-cols-2 gap-6">
            {architectures.map((arch, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                whileHover={{ borderColor: 'rgba(0, 240, 255, 0.2)' }}
                className="group p-6 rounded-xl bg-navy-800/50 border border-navy-600/30 transition-colors duration-300 relative overflow-hidden"
              >
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <h3 className="text-lg font-heading font-semibold text-white mb-1">{arch.title}</h3>
                <p className="text-sm text-slate-500 mb-6">{arch.description}</p>
                <div className="py-4">{arch.diagram}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
