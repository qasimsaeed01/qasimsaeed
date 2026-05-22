import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin, Phone, Mail, Globe,
  Download, ChevronDown
} from 'lucide-react';
import { FaGithub, FaLinkedin, FaTwitter, FaFacebook, FaInstagram } from 'react-icons/fa';
import { personalData } from '../data/portfolioData';

const titles = personalData.titles;

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const photoVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 } },
};

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    const current = titles[titleIndex];
    let charIndex = typing ? displayed.length : displayed.length;

    if (typing) {
      if (displayed.length < current.length) {
        const t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 1800);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
        return () => clearTimeout(t);
      } else {
        setTitleIndex((titleIndex + 1) % titles.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, titleIndex]);

  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-slate-bg via-white to-slate-bg flex items-center pt-20">
      <div className="max-w-7xl mx-auto px-6 w-full py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="order-2 lg:order-1"
          >
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 bg-accent text-white text-xs font-semibold px-4 py-1.5 rounded-full badge-pulse mb-6">
                <span className="w-2 h-2 bg-white rounded-full"></span>
                {personalData.greeting}
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="font-display text-5xl md:text-6xl lg:text-7xl font-black text-navy leading-tight mb-4"
            >
              I'M{' '}
              <span className="text-accent">{personalData.name.split(' ')[0]}</span>{' '}
              {personalData.name.split(' ').slice(1).join(' ')}
            </motion.h1>

            {/* Typing Title */}
            <motion.div variants={itemVariants} className="flex items-center gap-2 text-2xl font-display font-semibold text-slate-body mb-8 h-10">
              <span>{displayed}</span>
              <span className="typing-cursor text-accent">|</span>
            </motion.div>

            {/* Info List */}
            <motion.ul variants={itemVariants} className="space-y-3 mb-8">
              {[
                { icon: MapPin, text: personalData.location },
                { icon: Phone, text: personalData.phone },
                { icon: Mail, text: personalData.email },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-slate-body text-sm">
                  <span className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Icon size={15} className="text-accent" />
                  </span>
                  {text}
                </li>
              ))}
            </motion.ul>

            {/* Social Icons */}
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-10">
              {[
                { icon: FaFacebook, href: personalData.social.facebook, name: 'facebook' },
                { icon: FaTwitter, href: personalData.social.twitter, name: 'twitter' },
                { icon: FaLinkedin, href: personalData.social.linkedin, name: 'linkedin' },
                { icon: FaInstagram, href: personalData.social.instagram, name: 'instagram' },
                { icon: FaGithub, href: personalData.social.github, name: 'github' },
              ].map(({ icon: Icon, href, name }) => (
                <a
                  key={href + name}
                  href={href}
                  className="w-10 h-10 rounded-full border-2 border-slate-border text-slate-body hover:border-accent hover:text-accent hover:bg-accent/10 flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                >
                  <Icon size={16} />
                </a>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <a
                href={personalData.cv}
                download
                className="btn-primary"
              >
                <Download size={16} />
                Download CV
              </a>
              <a href="#contact" className="btn-outline">
                Hire Me
              </a>
            </motion.div>
          </motion.div>

          {/* Right — Photo */}
          <motion.div
            variants={photoVariants}
            initial="hidden"
            animate="visible"
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-full border-4 border-dashed border-accent/25 animate-spin-slow scale-110" />
              <div className="absolute inset-0 rounded-full border-2 border-accent/10 scale-125" />

              {/* Stats badge floating */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl px-4 py-3 z-10 border border-slate-border"
              >
                <p className="text-2xl font-display font-black text-accent">3+</p>
                <p className="text-xs text-slate-body font-medium">Years Exp.</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl px-4 py-3 z-10 border border-slate-border"
              >
                <p className="text-2xl font-display font-black text-accent">20+</p>
                <p className="text-xs text-slate-body font-medium">Projects</p>
              </motion.div>

              {/* Photo */}
              <div className="w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-8 border-white shadow-2xl relative z-0 bg-slate-100">
                <motion.img
                  src={personalData.photo}
                  alt={personalData.name}
                  className="w-full h-full object-cover object-top"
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
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(personalData.name)}&size=400&background=00A86B&color=fff&bold=true`;
                    }
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex flex-col items-center gap-2 mt-16"
        >
          <span className="text-xs text-slate-light uppercase tracking-widest">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.4 }}
          >
            <ChevronDown size={20} className="text-accent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
