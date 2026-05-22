import { personalData } from '../data/portfolioData';
import { FaGithub, FaLinkedin, FaTwitter, FaFacebook, FaInstagram } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy pt-20 pb-10 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 border-b border-slate-700/50 pb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <a href="#home" className="font-display font-bold text-2xl text-white inline-block mb-6">
              <span className="text-accent">&lt;</span>
              {personalData.name.split(' ')[0]}
              <span className="text-accent">/&gt;</span>
            </a>
            <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-xs">
              Building beautiful and functional digital experiences. Let's work together to bring your ideas to life.
            </p>
            <div className="flex items-center gap-4">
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
                  className="w-10 h-10 rounded-full bg-slate-800 text-slate-300 hover:bg-accent hover:text-white flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-display font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map(link => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-slate-400 hover:text-accent text-sm transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-display font-bold text-lg mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="text-slate-400 text-sm flex flex-col gap-1">
                <span className="text-white font-semibold">Location</span>
                {personalData.location}
              </li>
              <li className="text-slate-400 text-sm flex flex-col gap-1">
                <span className="text-white font-semibold">Email</span>
                {personalData.email}
              </li>
              <li className="text-slate-400 text-sm flex flex-col gap-1">
                <span className="text-white font-semibold">Phone</span>
                {personalData.phone}
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} {personalData.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-500 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-white text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

    </footer>
  );
}
