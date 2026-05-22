import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { pricing } from '../data/portfolioData';
import { Check, X } from 'lucide-react';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedIndex, setSelectedIndex] = useState(1); // Default to the 2nd card (Weekly Rate)

  return (
    <section id="pricing" className="py-24 bg-slate-bg">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-3">Choose Plan</p>
          <h2 className="section-title">Pricing <span className="text-accent">Plans</span></h2>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center"
        >
          {pricing.map((item, index) => {
            const isSelected = index === selectedIndex;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                onClick={() => setSelectedIndex(index)}
                whileHover={{ 
                  y: isSelected ? -24 : -12,
                  scale: 1.03,
                  boxShadow: isSelected 
                    ? "0 25px 50px -12px rgba(0, 168, 107, 0.35)" 
                    : "0 20px 40px -15px rgba(0, 0, 0, 0.1)"
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`card relative p-8 text-center transition-all duration-300 cursor-pointer bg-white ${
                  isSelected ? 'border-2 border-accent shadow-xl lg:-translate-y-4 glow-accent' : 'border border-slate-border hover:border-accent/30'
                }`}
              >
                {isSelected && (
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-white text-xs font-bold px-4 py-1.5 rounded-full"
                  >
                    {item.plan.includes('Weekly') ? 'POPULAR' : 'SELECTED'}
                  </motion.div>
                )}
                
                <h3 className="text-xl font-display font-bold text-navy mb-4">{item.plan}</h3>
                <div className="flex items-end justify-center gap-1 mb-8">
                  <span className="text-4xl font-black text-accent">{item.price}</span>
                  <span className="text-slate-body text-sm font-medium mb-1">{item.period}</span>
                </div>

                <ul className="space-y-4 mb-8 text-left">
                  {item.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      {feature.included ? (
                        <span className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                          <Check size={12} className="text-accent" />
                        </span>
                      ) : (
                        <span className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0">
                          <X size={12} className="text-slate-400" />
                        </span>
                      )}
                      <span className={`text-sm ${feature.included ? 'text-navy' : 'text-slate-400 line-through'}`}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`w-full block py-3 px-6 rounded-full font-semibold text-sm transition-all duration-300 text-center ${
                    isSelected
                      ? 'bg-accent text-white hover:bg-accent-light shadow-lg shadow-accent/30'
                      : 'bg-slate-bg text-navy hover:bg-navy hover:text-white'
                  }`}
                >
                  Hire Me ({item.plan.split(' ')[0]})
                </a>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
