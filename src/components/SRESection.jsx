import { motion } from 'framer-motion';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const severityColors = {
  'SEV-1': 'text-red-400 bg-red-500/10 border-red-500/30',
  'SEV-2': 'text-amber-400 bg-amber-500/10 border-amber-500/30',
  'SEV-3': 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30',
};

const severityPulse = {
  'SEV-1': { boxShadow: ['0 0 0px rgba(239,68,68,0)', '0 0 12px rgba(239,68,68,0.4)', '0 0 0px rgba(239,68,68,0)'] },
  'SEV-2': { boxShadow: ['0 0 0px rgba(245,158,11,0)', '0 0 10px rgba(245,158,11,0.3)', '0 0 0px rgba(245,158,11,0)'] },
  'SEV-3': { boxShadow: ['0 0 0px rgba(234,179,8,0)', '0 0 8px rgba(234,179,8,0.2)', '0 0 0px rgba(234,179,8,0)'] },
};

const incidents = [
  {
    severity: 'SEV-1',
    title: 'Jenkins Master OOM — Complete Pipeline Outage',
    impact: 'All CI/CD pipelines blocked across 50+ repositories',
    rootCause: 'Jenkins master memory leak from accumulated build history and plugin memory overhead',
    resolution: 'Implemented build history rotation, optimized JVM heap settings, migrated heavy builds to distributed agents',
    ttd: '5 min',
    ttr: '45 min',
    prevention: 'Added memory monitoring + auto-restart, build artifact cleanup cron',
  },
  {
    severity: 'SEV-1',
    title: 'Kubernetes Node Pool Exhaustion — Pod Scheduling Failures',
    impact: 'New deployments stuck in Pending state across production namespace',
    rootCause: 'Uncontrolled HPA scaling + resource requests misconfigurations consuming all node capacity',
    resolution: 'Resized node pool, implemented LimitRanges and ResourceQuotas, tuned HPA thresholds',
    ttd: '3 min',
    ttr: '30 min',
    prevention: 'Cluster autoscaler configured, resource governance policies enforced',
  },
  {
    severity: 'SEV-2',
    title: 'Terraform State Lock Deadlock',
    impact: 'All infrastructure changes blocked for 2 hours',
    rootCause: 'Concurrent pipeline runs attempted state modifications, S3 DynamoDB lock stuck',
    resolution: 'Force-unlocked state, implemented pipeline concurrency controls',
    ttd: '10 min',
    ttr: '25 min',
    prevention: 'Added Terraform lock timeout monitoring, pipeline serialization for state-modifying jobs',
  },
  {
    severity: 'SEV-2',
    title: 'SSL Certificate Expiry — Customer-Facing 502s',
    impact: 'Customer API endpoints returning 502 Bad Gateway for 15 minutes',
    rootCause: 'Automated cert-manager renewal failed due to DNS challenge misconfiguration',
    resolution: 'Manually renewed certificate, fixed DNS01 solver configuration',
    ttd: '2 min',
    ttr: '15 min',
    prevention: 'Added cert expiry monitoring with 30-day warning, tested renewal in staging',
  },
];

export default function SRESection() {
  return (
    <section id="sre" className="py-28 relative">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.p variants={fadeInUp} className="text-sm font-mono text-cyan-400 mb-3 tracking-wider uppercase">
            Incident Response
          </motion.p>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            SRE War Stories
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-slate-400 max-w-2xl mb-16">
            Real production incidents I&apos;ve investigated, resolved, and built prevention for — because reliability is earned, not assumed.
          </motion.p>

          <div className="space-y-5">
            {incidents.map((inc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ borderColor: 'rgba(0, 240, 255, 0.2)' }}
                className="group p-6 rounded-xl bg-navy-800/50 border border-navy-600/30 transition-colors duration-300 relative overflow-hidden"
              >
                {/* Glow on hover */}
                <div className="absolute -top-16 -right-16 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative">
                  {/* Header */}
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <motion.span
                      animate={severityPulse[inc.severity]}
                      transition={{ duration: 2, repeat: Infinity }}
                      className={`px-2.5 py-0.5 text-xs font-mono font-bold rounded border ${severityColors[inc.severity]}`}
                    >
                      {inc.severity}
                    </motion.span>
                    <h3 className="text-base font-heading font-semibold text-white">{inc.title}</h3>
                  </div>

                  {/* Details grid */}
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-xs font-mono text-slate-500 uppercase mb-1">Impact</p>
                      <p className="text-sm text-slate-400">{inc.impact}</p>
                    </div>
                    <div>
                      <p className="text-xs font-mono text-slate-500 uppercase mb-1">Root Cause</p>
                      <p className="text-sm text-slate-400">{inc.rootCause}</p>
                    </div>
                    <div>
                      <p className="text-xs font-mono text-slate-500 uppercase mb-1">Resolution</p>
                      <p className="text-sm text-slate-400">{inc.resolution}</p>
                    </div>
                    <div>
                      <p className="text-xs font-mono text-slate-500 uppercase mb-1">Prevention</p>
                      <p className="text-sm text-slate-400">{inc.prevention}</p>
                    </div>
                  </div>

                  {/* Timing badges */}
                  <div className="flex gap-4">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-700/50 border border-navy-600/30"
                    >
                      <span className="text-xs font-mono text-slate-500">TTD</span>
                      <span className="text-sm font-mono font-bold text-cyan-400">{inc.ttd}</span>
                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-700/50 border border-navy-600/30"
                    >
                      <span className="text-xs font-mono text-slate-500">TTR</span>
                      <span className="text-sm font-mono font-bold text-emerald-400">{inc.ttr}</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
