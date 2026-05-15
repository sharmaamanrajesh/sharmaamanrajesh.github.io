import { motion } from 'framer-motion';
import { blogPosts } from '../data/resumeData';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Blog() {
  return (
    <section id="blog" className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.p variants={fadeInUp} className="text-sm font-mono text-cyan-400 mb-3 tracking-wider uppercase">
            Writing
          </motion.p>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Technical Blog
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-slate-400 max-w-2xl mb-16">
            Deep dives into infrastructure patterns, production lessons, and engineering best practices.
          </motion.p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {blogPosts.map((post, i) => (
              <motion.a
                key={i}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={fadeInUp}
                whileHover={{
                  y: -6,
                  borderColor: 'rgba(0, 240, 255, 0.25)',
                  transition: { duration: 0.2 },
                }}
                className="group block p-6 rounded-xl bg-navy-800/50 border border-navy-600/30 transition-colors duration-300 relative overflow-hidden"
              >
                {/* Glow on hover */}
                <div className="absolute -top-16 -right-16 w-32 h-32 bg-cyan-500/8 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-0.5 text-xs font-mono rounded bg-navy-700/50 text-slate-500 border border-navy-600/30">
                      {post.category}
                    </span>
                    <span className="text-xs font-mono text-slate-600">{post.date}</span>
                  </div>
                  <h3 className="text-base font-heading font-semibold text-white mb-2 group-hover:text-cyan-50 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">{post.description}</p>
                  <div className="flex items-center gap-1 text-sm font-mono text-cyan-400 group-hover:text-cyan-300 transition-colors">
                    Read more
                    <motion.span
                      className="inline-block"
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      →
                    </motion.span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
