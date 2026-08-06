import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import GalaxyCanvas from './GalaxyCanvas';

// ── Letter-by-letter name animation ─────────────────────────
const NAME = 'Sandun';

function GlowLetter({ char, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.span
      initial={{ opacity: 0, y: 60, rotateX: -40 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{
        delay: 0.6 + index * 0.1,
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="inline-block cursor-default select-none relative"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Dynamic colorful aura glow behind each letter */}
      <motion.span
        animate={{
          opacity: hovered ? 1 : 0.4,
          scale: hovered ? 1.3 : 1.0,
        }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 blur-3xl rounded-full"
        style={{
          background: `radial-gradient(circle, hsl(${250 + index * 20}, 90%, 65%) 0%, transparent 70%)`,
          zIndex: -1,
        }}
      />
      <motion.span
        animate={{
          color: hovered ? `hsl(${250 + index * 25}, 90%, 50%)` : '#0A0A0A',
          textShadow: hovered
            ? `0 0 35px rgba(100, 60, 255, 0.5), 0 0 70px rgba(0, 102, 255, 0.3)`
            : '0 4px 20px rgba(0, 0, 0, 0.05)',
          y: hovered ? -8 : 0,
        }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="relative inline-block"
      >
        {char === ' ' ? '\u00A0' : char}
      </motion.span>
    </motion.span>
  );
}

// ── Floating Light Color Orbs ─────────────────────────────────
function FloatingOrbs() {
  const orbs = [
    { size: 380, x: '-8%',  y: '5%',   color: 'rgba(120,60,255,0.14)',  duration: 14 },
    { size: 300, x: '70%',  y: '50%',  color: 'rgba(0,102,255,0.12)',   duration: 18 },
    { size: 250, x: '50%',  y: '-10%', color: 'rgba(230,80,255,0.10)',  duration: 22 },
    { size: 180, x: '80%',  y: '10%',  color: 'rgba(0,200,200,0.10)',   duration: 16 },
    { size: 160, x: '15%',  y: '75%',  color: 'rgba(140,80,255,0.12)',  duration: 20 },
  ];

  return (
    <>
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.x,
            top: orb.y,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            filter: 'blur(50px)',
          }}
          animate={{
            y: [0, -30, 0, 20, 0],
            x: [0, 15, -10, 5, 0],
            scale: [1, 1.1, 0.95, 1.05, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 1.5,
          }}
        />
      ))}
    </>
  );
}

// ── Subtle Space Grid Overlay ─────────────────────────────────
function SpaceGrid() {
  return (
    <div
      className="absolute inset-0 pointer-events-none opacity-[0.03]"
      style={{
        backgroundImage:
          'linear-gradient(#0066FF 1px, transparent 1px), linear-gradient(90deg, #0066FF 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }}
    />
  );
}

// ── Typewriter Subtitle ──────────────────────────────────────
const SUBTITLE_WORDS = ['Developer', 'Designer', 'Creator', 'Engineer'];

function TypewriterSubtitle() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) {
      const t = setTimeout(() => setPaused(false), 1400);
      return () => clearTimeout(t);
    }
    const word = SUBTITLE_WORDS[wordIndex];
    let timeout;
    if (!deleting) {
      if (displayed.length < word.length) {
        timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 80);
      } else {
        setPaused(true);
        setDeleting(true);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
      } else {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % SUBTITLE_WORDS.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, paused, wordIndex]);

  return (
    <span className="inline-flex items-center gap-1">
      <span
        className="font-bold"
        style={{
          background: 'linear-gradient(135deg, #0066FF 0%, #8B5CF6 50%, #EC4899 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        {displayed}
      </span>
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }}
        className="w-0.5 h-5 bg-[#0066FF] inline-block ml-0.5 rounded-full"
      />
    </span>
  );
}

// ── Scroll Cue ───────────────────────────────────────────────
function ScrollCue() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.5, duration: 0.8 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
    >
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="flex flex-col items-center gap-1"
      >
        <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-gray-400">
          Explore
        </span>
        <svg className="w-5 h-5 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </motion.div>
    </motion.div>
  );
}

// ── Main White Galaxy Hero ───────────────────────────────────
export default function GalaxyHero() {
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 18 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 18 });
  const nameX = useTransform(springX, [-1, 1], [-10, 10]);
  const nameY = useTransform(springY, [-1, 1], [-6, 6]);

  useEffect(() => {
    const handleMouse = (e) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      mouseX.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
      mouseY.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, [mouseX, mouseY]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full min-h-screen overflow-hidden flex items-center justify-center bg-white"
    >
      {/* Light Galaxy Canvas Background */}
      <GalaxyCanvas />
      <FloatingOrbs />
      <SpaceGrid />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 pt-16">
        {/* Availability Pill */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 bg-white/70 backdrop-blur-md shadow-sm"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="text-xs font-semibold text-gray-700 tracking-wide">
            Available for work
          </span>
        </motion.div>

        {/* Giant Name with Galaxy Animation Behind */}
        <motion.div style={{ x: nameX, y: nameY }} className="mb-4 relative">
          {/* Top Shimmer Line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mx-auto mb-4 h-px w-36 rounded-full"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(0, 102, 255, 0.6), transparent)' }}
          />

          {/* Name Display */}
          <h1
            className="font-black leading-none tracking-[-0.04em] mb-2 text-[#0A0A0A]"
            style={{ fontSize: 'clamp(5rem, 18vw, 15rem)', perspective: '800px' }}
          >
            {NAME.split('').map((char, i) => (
              <GlowLetter key={i} char={char} index={i} />
            ))}
          </h1>

          {/* Bottom Shimmer Line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="mx-auto mt-3 h-px w-64 rounded-full"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.5), rgba(0, 102, 255, 0.5), transparent)',
            }}
          />
        </motion.div>

        {/* Typewriter Role */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.7 }}
          className="text-xl md:text-3xl font-light text-gray-600 mb-3 tracking-wide"
        >
          Full-Stack <TypewriterSubtitle />
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.7 }}
          className="text-sm md:text-base text-gray-500 max-w-md leading-relaxed mb-10 tracking-wide font-normal"
        >
          Crafting premium digital experiences with elegant engineering and modern design.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#work"
            id="galaxy-cta-work"
            className="btn-primary relative group inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-white bg-[#0A0A0A] hover:bg-[#0066FF] transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-[#0066FF]/20"
          >
            <span>View my work</span>
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#contact"
            id="galaxy-cta-contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-gray-800 bg-white border border-gray-200 hover:border-[#0066FF] hover:text-[#0066FF] transition-all duration-300 shadow-sm"
          >
            Get in touch
            <svg className="w-4 h-4 transition-transform group-hover:rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.7 }}
          className="mt-10 flex items-center gap-3"
        >
          {[
            {
              label: 'GitHub',
              href: 'https://github.com',
              icon: (
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              ),
            },
            {
              label: 'LinkedIn',
              href: 'https://linkedin.com',
              icon: (
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              ),
            },
            {
              label: 'Dribbble',
              href: 'https://dribbble.com',
              icon: (
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.017-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.816zm-11.62-2.073c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-8.955c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.176zM9.6 2.052c.282.38 2.145 2.914 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702-1.81-1.61-4.19-2.586-6.795-2.586-.46 0-.91.03-1.4.09zm10.828 3.51c-.22.29-1.935 2.493-5.724 4.04.24.49.47.985.68 1.486.08.18.15.36.22.53 3.41-.43 6.8.26 7.14.33-.02-2.42-.88-4.64-2.31-6.386z" />
                </svg>
              ),
            },
          ].map((s) => (
            <motion.a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-500 hover:text-[#0066FF] bg-gray-50 hover:bg-blue-50 border border-gray-200 transition-all duration-200"
            >
              {s.icon}
            </motion.a>
          ))}
        </motion.div>
      </div>

      <ScrollCue />
    </section>
  );
}
