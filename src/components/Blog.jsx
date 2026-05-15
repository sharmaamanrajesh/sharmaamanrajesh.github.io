import { motion } from 'framer-motion';
import { blogPosts } from '../data/resumeData';
import { FiArrowRight } from 'react-icons/fi';

export default function Blog() {
  return (
    <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-heading">$ cat latest-posts.md</p>
          <h2 className="section-title">Blog</h2>
        </motion.div>

        {/* Blog cards */}
        <div className="grid sm:grid-cols-2 gap-6 mt-8">
          {blogPosts.map((post, i) => (
            <motion.a
              key={i}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="terminal-window glow-border group block"
            >
              <div className="terminal-header">
                <span className="terminal-dot bg-red-500" />
                <span className="terminal-dot bg-yellow-500" />
                <span className="terminal-dot bg-green-500" />
                <span className="terminal-title">post-{i + 1}.md</span>
              </div>
              <div className="p-5">
                <span className="text-xs font-mono text-primary/70">{post.date}</span>
                <h3 className="text-lg font-bold text-white mt-1 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-1 mt-4 text-sm font-mono text-gray-500 group-hover:text-primary transition-colors">
                  <span>Read more</span>
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
