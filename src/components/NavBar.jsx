import { motion, useScroll } from 'framer-motion';
import { useState, useEffect } from 'react';

const navLinks = ['Work', 'About', 'Skills', 'Certifications', 'Contact'];

export default function NavBar({ dark }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const unsub = scrollY.on('change', (y) => setScrolled(y > 20));
    return unsub;
  }, [scrollY]);

  const textColor = dark && !scrolled ? 'text-white/80' : 'text-[#444]';
  const logoColor = dark && !scrolled ? 'text-white' : 'text-[#0A0A0A]';

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#"
          className="flex items-center gap-3 group"
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        >
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${dark && !scrolled ? 'bg-white/10 border border-white/20' : 'bg-[#0A0A0A]'}`}>
            <span className="font-black text-sm tracking-tight text-white">S</span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className={`font-semibold tracking-tight text-sm leading-none ${logoColor}`}>
                Sandun<span className="text-[#0066FF]">.</span>
              </span>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
            </div>
            <span className="text-[10px] font-medium text-gray-400">BICT (Hons) Undergrad • Open for Hire</span>
          </div>
        </motion.a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.li
              key={link}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
            >
              <a
                href={`#${link.toLowerCase()}`}
                className={`nav-link text-sm font-medium tracking-tight ${textColor}`}
              >
                {link}
              </a>
            </motion.li>
          ))}
        </ul>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="hidden md:block"
        >
          <a
            href="mailto:sandunbandara978@gmail.com"
            className="btn-primary inline-flex items-center gap-2 bg-[#0066FF] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-blue-700 transition-colors duration-300 shadow-sm"
          >
            <span>Hire Me</span>
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 transition-all duration-300 ${dark && !scrolled ? 'bg-white' : 'bg-[#0A0A0A]'} ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-0.5 transition-all duration-300 ${dark && !scrolled ? 'bg-white' : 'bg-[#0A0A0A]'} ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 transition-all duration-300 ${dark && !scrolled ? 'bg-white' : 'bg-[#0A0A0A]'} ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden glass border-t border-white/30 px-6 pb-6 pt-4"
        >
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="block py-3 text-[#0A0A0A] font-medium border-b border-gray-100 last:border-0"
              onClick={() => setMobileOpen(false)}
            >
              {link}
            </a>
          ))}
          <a
            href="mailto:sandunbandara978@gmail.com"
            className="mt-4 inline-flex items-center gap-2 bg-[#0066FF] text-white text-sm font-semibold px-5 py-2.5 rounded-full"
          >
            Hire Me (Send Offer)
          </a>
        </motion.div>
      )}
    </motion.header>
  );
}
