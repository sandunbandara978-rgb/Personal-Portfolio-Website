import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { useRef, useEffect } from 'react';
import BrowserMockup from './BrowserMockup';
import SkillBadges from './SkillBadges';

export default function HeroSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const mockupY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { stiffness: 100, damping: 20 });
  const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 100, damping: 20 });

  useEffect(() => {
    const handleMouse = (e) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set(e.clientX / innerWidth - 0.5);
      mouseY.set(e.clientY / innerHeight - 0.5);
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, [mouseX, mouseY]);

  const headlineWords1 = ['Crafting', 'code', '&'];
  const headlineWords2 = ['building', 'for', 'the', 'future.'];

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen pt-32 pb-20 bg-[#FAFAFA] text-[#0A0A0A] overflow-hidden flex flex-col justify-between"
    >
      <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />

      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-gradient-to-tr from-blue-100/40 via-purple-50/30 to-transparent blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 w-full z-10 my-auto">
        {/* Open to Internships & Jobs Badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex justify-center md:justify-start mb-8 flex-wrap gap-2"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 shadow-sm text-xs font-bold text-emerald-700">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>Open for Software Engineering Internships & Entry-Level Jobs</span>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-gray-200/80 shadow-sm text-xs font-semibold text-gray-700">
            <span>BICT (Hons) Undergraduate @ University of Vavuniya</span>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-6 text-center md:text-left">
            <h1 className="text-display tracking-tight text-[#0A0A0A] mb-6">
              {/* Line 1 */}
              <span className="block py-1">
                {headlineWords1.map((word, i) => (
                  <motion.span
                    key={word}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.15 + i * 0.08, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="inline-block mr-3 sm:mr-4 lg:mr-5 py-1"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
              {/* Line 2 */}
              <span className="block py-1">
                {headlineWords2.map((word, i) => (
                  <motion.span
                    key={word}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.35 + i * 0.08, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className={`inline-block mr-3 sm:mr-4 lg:mr-5 py-1 ${word === 'future.' ? 'gradient-text' : ''}`}
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.7 }}
              className="text-subhead text-gray-600 max-w-xl mb-8 leading-relaxed font-normal"
            >
              Hi, I'm <span className="font-semibold text-[#0A0A0A]">Sandun Bandara</span> — Bachelor of Information and Communication Technology (BICT Hons) Undergraduate at University of Vavuniya. Actively seeking <span className="font-bold text-[#0066FF]">Software Engineering Internships & Full-Time Software Roles</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-10"
            >
              <a
                href="#contact"
                className="btn-primary inline-flex items-center gap-2.5 bg-[#0066FF] text-white text-sm font-bold px-7 py-3.5 rounded-full hover:bg-blue-700 transition-all duration-300 shadow-lg shadow-[#0066FF]/25"
              >
                <span>Hire Me / Send Internship Offer</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>

              <a
                href="#work"
                className="inline-flex items-center gap-2 bg-white text-[#0A0A0A] text-sm font-semibold px-7 py-3.5 rounded-full border border-gray-200 hover:border-gray-400 hover:bg-gray-50 transition-all duration-300 shadow-sm"
              >
                View Projects
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0, duration: 0.6 }}
              className="pt-2 border-t border-gray-200/60"
            >
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Core Technical Skills</p>
              <SkillBadges />
            </motion.div>
          </div>

          <motion.div
            style={{ y: mockupY, opacity, rotateX: tiltX, rotateY: tiltY }}
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <BrowserMockup />
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.7 }}
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full mt-12 pt-8 border-t border-gray-200/80"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
          {[
            { value: 'Open For Hire', label: 'Internships & Full-Time Jobs' },
            { value: 'BICT (Hons)', label: 'Univ. of Vavuniya (Undergrad)' },
            { value: '10+ Projects', label: 'GitHub Repositories' },
            { value: '10 Certifications', label: 'AWS, React, Node, Python' },
          ].map((stat, i) => (
            <div key={i} className="border-l-2 border-[#0066FF]/30 pl-4">
              <p className="text-lg lg:text-xl font-black text-[#0A0A0A] tracking-tight">{stat.value}</p>
              <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
