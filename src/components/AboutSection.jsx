import { motion } from 'framer-motion';

const timelineItems = [
  {
    year: '2023 – Present',
    role: 'BICT (Hons) Undergraduate',
    company: 'University of Vavuniya',
    type: 'University',
    description: 'Currently pursuing Bachelor of Information and Communication Technology (BICT Hons) degree. Core modules: Web Application Development, Software Engineering, Database Systems, Computer Networks, OOP, and Data Structures.',
  },
  {
    year: '2020 – 2022',
    role: 'G.C.E. Advanced Level (Secondary Education)',
    company: 'Peradeniya Central College',
    type: 'Secondary',
    description: 'Completed Advanced Level education focusing on Physical Science / Mathematics stream, active in student societies and tech clubs.',
  },
  {
    year: '2008 – 2019',
    role: 'Primary & Junior Secondary Education',
    company: 'Sarasavi Uyana College, Kandy',
    type: 'Primary',
    description: 'Completed primary and junior secondary education. Passed G.C.E. Ordinary Level with top academic performance.',
  },
];

const values = [
  {
    icon: '💡',
    title: 'Problem Solving',
    body: 'Deep interest in Data Structures, Algorithms, and logical problem solving to write clean, efficient code.',
    accent: '#0066FF',
    badge: 'Core Focus',
  },
  {
    icon: '🚀',
    title: 'Fast Learner',
    body: 'Eager to adopt new web technologies, frameworks, and industry software engineering practices.',
    accent: '#10B981',
    badge: 'Adaptability',
  },
  {
    icon: '🤝',
    title: 'Team Collaboration',
    body: 'Experienced in Agile teamwork, Git collaborative workflows, and peer pair programming.',
    accent: '#8B5CF6',
    badge: 'Teamwork',
  },
  {
    icon: '✦',
    title: 'Attention to Detail',
    body: 'Passionate about modern responsive web design, UI/UX aesthetics, and clean code architecture.',
    accent: '#F59E0B',
    badge: 'Quality & UX',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="pt-32 pb-16 bg-white relative overflow-hidden">
      {/* Light Top Section: Bio + Professional Photo Card + Education Timeline */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 mb-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Side: Professional Headshot Card + Bio */}
          <div className="lg:col-span-6">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs font-bold tracking-[0.2em] uppercase text-[#0066FF] mb-3 block"
            >
              About Me
            </motion.span>
            
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-headline text-[#0A0A0A] mb-8"
            >
              Sandun Bandara —<br />BICT (Hons) Undergrad at Vavuniya.
            </motion.h2>

            {/* Professional Portrait Card - Face Framing Fixed */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative mb-8 rounded-3xl overflow-hidden shadow-2xl border border-gray-200/80 group max-w-md bg-[#0A0A0A]"
            >
              {/* Image Container with precise Face Framing (object-[center_15%]) */}
              <div className="aspect-[4/5] w-full overflow-hidden relative bg-[#0D1117]">
                <img
                  src="/sandun_headshot.png"
                  alt="Sandun Bandara - Full-Stack Developer"
                  className="w-full h-full object-cover object-[center_15%] group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Gradient vignette for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-80" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-black/40 backdrop-blur-md border border-white/20 text-white shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-[#0066FF] animate-pulse" />
                    University of Vavuniya
                  </span>
                </div>

                {/* Bottom Profile Info Overlay */}
                <div className="absolute bottom-4 left-4 right-4 z-10 text-white flex items-end justify-between">
                  <div>
                    <h3 className="font-extrabold text-xl leading-tight tracking-tight text-white">Sandun Bandara</h3>
                    <p className="text-xs text-blue-300 font-medium mt-0.5">BICT (Hons) Software Undergrad</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/20 backdrop-blur-md border border-emerald-400/40 text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Open to Hire
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Bio Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="space-y-4 text-gray-500 leading-relaxed font-normal"
            >
              <p>
                Hello! I'm <span className="font-semibold text-[#0A0A0A]">Sandun Bandara</span> — a <span className="font-semibold text-[#0A0A0A]">Bachelor of Information and Communication Technology (BICT Hons)</span> Undergraduate student at the <span className="font-semibold text-[#0A0A0A]">University of Vavuniya</span> in Sri Lanka.
              </p>
              <p>
                My educational journey started at <span className="font-semibold text-[#0A0A0A]">Sarasavi Uyana College, Kandy</span> (2008–2019), followed by <span className="font-semibold text-[#0A0A0A]">Peradeniya Central College</span> (2020–2022), and now pursuing my BICT (Hons) degree at the <span className="font-semibold text-[#0A0A0A]">University of Vavuniya</span> (2023–Present).
              </p>
              <p>
                I am passionate about full-stack web development, building clean software applications, and actively seeking <span className="font-semibold text-[#0A0A0A]">Software Engineering Internships & Career Opportunities</span>.
              </p>
            </motion.div>
          </div>

          {/* Right Side: Education History Timeline */}
          <div className="lg:col-span-6">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs font-bold tracking-[0.2em] uppercase text-gray-400 mb-8 block"
            >
              Education History
            </motion.span>

            <div className="relative">
              <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-[#0066FF] via-gray-200 to-transparent" />
              <div className="space-y-6">
                {timelineItems.map((item, i) => (
                  <motion.div
                    key={item.year + item.company}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ delay: i * 0.15, duration: 0.6 }}
                    className="relative pl-12 group"
                  >
                    <div className="absolute left-0 top-1.5 w-8 h-8 rounded-full bg-white border-2 border-gray-200 group-hover:border-[#0066FF] transition-colors duration-300 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-gray-300 group-hover:bg-[#0066FF] transition-colors duration-300" />
                    </div>
                    <div className="bg-[#FAFAFA] rounded-2xl p-4 border border-gray-100 hover:border-[#0066FF]/20 hover:shadow-lg transition-all duration-300">
                      <div className="flex items-start justify-between mb-1.5">
                        <div>
                          <h4 className="font-bold text-sm text-[#0A0A0A] leading-tight">{item.role}</h4>
                          <p className="text-xs text-[#0066FF] font-semibold mt-0.5">{item.company}</p>
                        </div>
                        <div className="text-right flex-shrink-0 ml-3">
                          <span className="text-xs font-bold text-gray-700">{item.year}</span>
                          <span
                            className={`block text-[10px] font-medium mt-0.5 px-2 py-0.5 rounded-full ${
                              item.type === 'University'
                                ? 'bg-blue-50 text-blue-600'
                                : item.type === 'Secondary'
                                ? 'bg-purple-50 text-purple-600'
                                : 'bg-amber-50 text-amber-600'
                            }`}
                          >
                            {item.type}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.a
              href="/Sandun_Bandara_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="mt-6 ml-12 inline-flex items-center gap-2 border border-gray-200 text-xs font-semibold text-[#0A0A0A] px-5 py-2.5 rounded-full hover:border-[#0066FF]/40 hover:bg-[#0066FF]/5 hover:text-[#0066FF] transition-all duration-300 bg-white shadow-sm"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Request Full Resume / CV (PDF)
            </motion.a>
          </div>
        </div>
      </div>

      {/* FULL-BLEED DARK STRIP BANNER: Core Principles & Strengths */}
      <div className="w-full bg-[#0A0A0A] text-white py-16 border-y border-white/10 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-96 bg-[#0066FF]/15 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-80 h-80 bg-purple-500/10 blur-3xl rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="text-center mb-12">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs font-bold tracking-[0.25em] uppercase text-[#0066FF] mb-2 block"
            >
              Core Principles & Strengths
            </motion.span>
            <motion.h3
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl md:text-3xl font-black text-white"
            >
              How I approach software development.
            </motion.h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="bg-[#161B22] rounded-3xl p-6 border border-white/10 hover:border-white/25 hover:-translate-y-1.5 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl block group-hover:scale-110 transition-transform">{v.icon}</span>
                    <span
                      className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/10"
                      style={{ backgroundColor: `${v.accent}18`, color: v.accent }}
                    >
                      {v.badge}
                    </span>
                  </div>
                  <h4 className="font-bold text-lg text-white mb-2 group-hover:text-[#0066FF] transition-colors">
                    {v.title}
                  </h4>
                  <p className="text-xs text-gray-400 leading-relaxed font-normal">
                    {v.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
