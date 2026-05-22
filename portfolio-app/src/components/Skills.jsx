import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { skills } from '../data/portfolioData';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-3">Professional Skills</p>
          <h2 className="section-title">My <span className="text-accent">Skills</span></h2>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12"
        >
          {skills.map((skill) => (
            <motion.div key={skill.name} variants={itemVariants} className="skill-card group">
              <div className="relative w-32 h-32 flex items-center justify-center">
                {/* SVG Progress Circle */}
                <svg className="w-full h-full -rotate-90 progress-circle">
                  {/* Background Circle */}
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    strokeWidth="8"
                    stroke="#F5F7FA"
                    fill="none"
                  />
                  {/* Progress Circle */}
                  <motion.circle
                    cx="64"
                    cy="64"
                    r="56"
                    strokeWidth="8"
                    stroke="#00A86B"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ strokeDasharray: 351, strokeDashoffset: 351 }}
                    animate={isInView ? { strokeDashoffset: 351 - (351 * skill.percent) / 100 } : {}}
                    transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                  />
                </svg>
                {/* Percentage Text inside circle */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-display font-bold text-navy group-hover:text-accent transition-colors duration-300">
                    {skill.percent}%
                  </span>
                </div>
              </div>
              <h3 className="text-base font-semibold text-navy mt-2 group-hover:text-accent transition-colors duration-300">
                {skill.name}
              </h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
