import { motion, useInView } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function CountUp({ target, suffix = '', prefix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const numericTarget = parseFloat(target.replace(/[^0-9.]/g, ''));

  useEffect(() => {
    if (!inView || isNaN(numericTarget)) return;
    let start = 0;
    const duration = 1500;
    const step = 16;
    const increment = numericTarget / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= numericTarget) {
        setCount(numericTarget);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start * 10) / 10);
      }
    }, step);
    return () => clearInterval(timer);
  }, [inView, numericTarget]);

  const display = isNaN(numericTarget)
    ? target
    : `${prefix}${count % 1 === 0 ? Math.floor(count) : count.toFixed(1)}${suffix}`;

  return <span ref={ref}>{inView ? display : `${prefix}0${suffix}`}</span>;
}

function parseMetricValue(val) {
  if (val.startsWith('$')) return { prefix: '$', target: val, suffix: val.endsWith('+') ? 'K+' : 'K' };
  if (val.endsWith('%')) return { prefix: '', target: val, suffix: '%' };
  if (val.endsWith('+')) return { prefix: '', target: val, suffix: '+' };
  return { prefix: '', target: val, suffix: '' };
}

const metrics = [
  { value: '60%', label: 'Faster Deployments', detail: 'CI/CD pipeline optimization' },
  { value: '99.9%', label: 'Service Uptime', detail: 'Across production systems' },
  { value: '$37K+', label: 'Annual Cost Savings', detail: 'Self-hosted runner fleet' },
  { value: '50+', label: 'Repositories Managed', detail: 'Centralized CI/CD platform' },
  { value: '60%', label: 'MTTA Reduction', detail: 'PagerDuty + Jenkins integration' },
  { value: '90%', label: 'Less Manual Effort', detail: 'DR automation & sync pipelines' },
  { value: '10+', label: 'Incidents Resolved', detail: 'Critical production systems' },
  { value: '40%', label: 'Faster Data Sync', detail: 'Environment synchronization' },
];

export default function Impact() {
  return (
    <section id="impact" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
        >
          <motion.p variants={fadeInUp} className="text-sm font-mono text-cyan-400 mb-3 tracking-wider uppercase">
            Engineering Impact
          </motion.p>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Measurable Results
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-slate-400 max-w-2xl mb-16">
            Quantified outcomes from production infrastructure work — not vanity metrics, but real operational improvements.
          </motion.p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {metrics.map((metric, i) => {
              const { prefix, suffix } = parseMetricValue(metric.value);
              return (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  whileHover={{
                    scale: 1.04,
                    borderColor: 'rgba(0, 240, 255, 0.35)',
                    transition: { duration: 0.2 },
                  }}
                  className="group relative p-6 rounded-xl bg-navy-800/50 border border-navy-600/30 transition-colors duration-300 overflow-hidden"
                >
                  <div className="text-3xl md:text-4xl font-heading font-bold text-white mb-1 font-mono tracking-tight">
                    <CountUp target={metric.value} prefix={prefix} suffix={suffix} />
                  </div>
                  <div className="text-sm font-medium text-slate-300 mb-2">
                    {metric.label}
                  </div>
                  <div className="text-xs text-slate-500">
                    {metric.detail}
                  </div>
                  {/* Shimmer on hover */}
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-shimmer pointer-events-none" />
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
