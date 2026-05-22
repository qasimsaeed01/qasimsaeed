import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { education, experience } from '../data/portfolioData';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const itemVariantsRight = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="py-24 bg-slate-bg">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-3">Resume</p>
          <h2 className="section-title">My Education & <span className="text-accent">Experience</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12" ref={ref}>
          {/* Education Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <h3 className="text-2xl font-display font-bold text-navy mb-8 border-b-2 border-accent pb-2 inline-block">
              Education
            </h3>
            <div className="space-y-6">
              {education.map((item, index) => (
                <motion.div key={index} variants={itemVariants} className="card p-6 border-l-4 border-l-accent hover:-translate-y-1 transition-transform duration-300">
                  <span className="inline-block bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full mb-3">
                    {item.year}
                  </span>
                  <h4 className="text-lg font-bold text-navy mb-1">{item.degree}</h4>
                  <p className="text-sm font-medium text-slate-body mb-3">{item.institution}</p>
                  <p className="text-sm text-slate-body leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Experience Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <h3 className="text-2xl font-display font-bold text-navy mb-8 border-b-2 border-accent pb-2 inline-block">
              Experience
            </h3>
            <div className="space-y-6">
              {experience.map((item, index) => (
                <motion.div key={index} variants={itemVariantsRight} className="card p-6 border-l-4 border-l-navy hover:-translate-y-1 transition-transform duration-300">
                  <span className="inline-block bg-navy/10 text-navy text-xs font-bold px-3 py-1 rounded-full mb-3">
                    {item.year}
                  </span>
                  <h4 className="text-lg font-bold text-navy mb-1">{item.role}</h4>
                  <p className="text-sm font-medium text-accent mb-3">{item.company}</p>
                  <p className="text-sm text-slate-body leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
