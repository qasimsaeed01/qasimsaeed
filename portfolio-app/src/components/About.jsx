import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Download } from 'lucide-react';
import { personalData } from '../data/portfolioData';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left — Illustration */}
          <motion.div variants={itemVariants} className="relative flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Background shape */}
              <div className="absolute -top-6 -left-6 w-64 h-64 bg-accent/5 rounded-3xl rotate-12" />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-navy/5 rounded-3xl -rotate-12" />

              {/* Profile image styled as about illustration */}
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-slate-border bg-slate-100">
                <motion.img
                  src={personalData.photo}
                  alt="About me"
                  className="w-full object-cover object-top"
                  style={{ aspectRatio: '4/5' }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: imgLoaded ? 1 : 0 }}
                  transition={{ duration: 0.5 }}
                  onLoad={() => setImgLoaded(true)}
                  onError={(e) => {
                    const currentSrc = e.target.src;
                    if (currentSrc.includes('my-photo.jpg')) {
                      e.target.src = '/my-photo.png';
                    } else if (currentSrc.includes('/my-photo.png')) {
                      e.target.src = '/about-photo.png';
                    } else if (currentSrc.includes('/about-photo.png')) {
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(personalData.name)}&size=500&background=00A86B&color=fff&bold=true`;
                    }
                  }}
                />
              </div>

              {/* Experience badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute bottom-8 -right-8 bg-white rounded-2xl shadow-xl p-4 border border-slate-border z-20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
                    <span className="text-accent text-lg font-black">3+</span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-body">Years of</p>
                    <p className="text-sm font-bold text-navy">Experience</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right — Content */}
          <motion.div variants={itemVariants}>
            <motion.p variants={itemVariants} className="text-accent text-sm font-semibold uppercase tracking-widest mb-3">
              Get To Know Me
            </motion.p>
            <motion.h2 variants={itemVariants} className="font-display text-4xl md:text-5xl font-black text-navy mb-6 leading-tight">
              About <span className="text-accent">Me</span>
            </motion.h2>
            <motion.p variants={itemVariants} className="text-slate-body leading-relaxed mb-6 text-base">
              {personalData.bio}
            </motion.p>
            <motion.p variants={itemVariants} className="text-slate-body leading-relaxed mb-8 text-base">
              I thrive in collaborative environments and am passionate about creating meaningful digital experiences that make a real difference. When I'm not coding, I enjoy exploring new technologies and contributing to open-source projects.
            </motion.p>

            {/* Stats row */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 mb-8">
              {personalData.stats.map(stat => (
                <div key={stat.label} className="bg-slate-bg rounded-2xl p-4 text-center">
                  <p className="font-display text-3xl font-black text-accent">{stat.value}</p>
                  <p className="text-xs text-slate-body mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            <motion.div variants={itemVariants}>
              <a href={personalData.cv} download className="btn-primary">
                <Download size={16} />
                Download CV
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
