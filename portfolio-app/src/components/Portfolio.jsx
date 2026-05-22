import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { portfolio } from '../data/portfolioData';
import { ExternalLink } from 'lucide-react';

const categories = ["All", ...new Set(portfolio.map(item => item.category))];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const filteredProjects = activeFilter === "All"
    ? portfolio
    : portfolio.filter(item => item.category === activeFilter);

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-3">My Projects</p>
          <h2 className="section-title">Recent <span className="text-accent">Works</span></h2>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-accent text-white shadow-lg shadow-accent/30'
                  : 'bg-transparent text-navy border border-slate-border hover:border-accent hover:text-accent'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="portfolio-card group relative rounded-2xl overflow-hidden bg-slate-bg shadow-sm hover:shadow-xl transition-shadow"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="portfolio-overlay absolute inset-0 bg-navy/80 flex flex-col items-center justify-center p-6 text-center">
                    <a
                      href={project.link}
                      className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white mb-4 hover:bg-white hover:text-accent transition-colors duration-300 transform translate-y-4 group-hover:translate-y-0"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <p className="text-accent text-sm font-semibold mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                      {project.category}
                    </p>
                    <h3 className="text-white text-xl font-display font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                      {project.title}
                    </h3>
                  </div>
                </div>
                <div className="p-5 bg-white border-t border-slate-border flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium bg-slate-bg text-slate-body px-2.5 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
