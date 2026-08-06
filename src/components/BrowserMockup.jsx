import { motion } from 'framer-motion';

export default function BrowserMockup() {
  const codeLines = [
    { indent: 0, content: 'interface', keyword: true, rest: ' StudentProfile {' },
    { indent: 1, content: 'degree:', keyword: false, rest: ' "BICT (Hons) ICT";' },
    { indent: 1, content: 'university:', keyword: false, rest: ' "University of Vavuniya";' },
    { indent: 1, content: 'skills:', keyword: false, rest: ' ["React", "TypeScript", "Python", "Java"];' },
    { indent: 0, content: '}' },
    { indent: 0, content: 'const', keyword: true, rest: ' developer: StudentProfile = {' },
    { indent: 1, content: 'status:', keyword: false, rest: ' "Seeking Software Engineering Internships",' },
    { indent: 1, content: 'location:', keyword: false, rest: ' "Sri Lanka",' },
    { indent: 0, content: '};' },
  ];

  return (
    <div className="relative w-full max-w-[580px]">
      <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-4/5 h-16 bg-black/10 blur-2xl rounded-full" />

      <motion.div
        className="animate-float relative rounded-2xl overflow-hidden glow-white border border-gray-200/80 shadow-2xl"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Browser Chrome */}
        <div className="browser-chrome px-4 py-3 flex items-center gap-3 bg-gradient-to-b from-[#F3F4F6] to-[#E5E7EB]">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
            <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
            <div className="w-3 h-3 rounded-full bg-[#28CA41]" />
          </div>
          <div className="flex-1 bg-white/80 backdrop-blur-sm rounded-md px-3 py-1 flex items-center gap-2 border border-gray-200/50">
            <svg className="w-3 h-3 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            <span className="text-xs text-gray-500 font-medium">sandun.dev / bict_profile.ts</span>
          </div>
          <div className="flex gap-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="w-5 h-5 rounded bg-black/5 flex items-center justify-center">
                <div className="w-2 h-0.5 bg-gray-400 rounded-full" />
              </div>
            ))}
          </div>
        </div>

        {/* Editor Content */}
        <div className="bg-[#0D1117] min-h-[320px] p-6 font-mono text-sm">
          <div className="space-y-1">
            {codeLines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.08, duration: 0.4 }}
                className="flex items-center"
              >
                <span className="text-[#6B7280] w-6 text-right mr-4 text-xs select-none">{i + 1}</span>
                <span style={{ paddingLeft: `${line.indent * 20}px` }} className="flex-1">
                  {line.keyword
                    ? <><span className="text-[#FF7B72]">{line.content}</span><span className="text-[#E6EDF3]">{line.rest}</span></>
                    : <span className="text-[#79C0FF]">{line.content}<span className="text-[#E6EDF3]">{line.rest}</span></span>
                  }
                </span>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-2 ml-10 flex items-center"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <div className="w-0.5 h-4 bg-[#0066FF]" />
          </motion.div>

          <div className="mt-6 flex items-center justify-between text-xs text-[#6B7280]">
            <div className="flex gap-4">
              <span className="text-[#3FB950]">● TypeScript</span>
              <span>UTF-8</span>
              <span>Ln 9, Col 3</span>
            </div>
            <div className="flex items-center gap-1 text-[#0066FF]">
              <div className="w-1.5 h-1.5 rounded-full bg-[#0066FF] animate-pulse" />
              <span>Available for Hire</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating Metric Badges */}
      <FloatingCard
        className="-top-6 -left-8"
        delay={1.2}
        icon="🎓"
        label="Degree"
        value="BICT (Hons)"
        unit=" ICT"
      />
      <FloatingCard
        className="-bottom-4 -right-6"
        delay={1.5}
        icon="🚀"
        label="Projects"
        value="10+"
        unit=" Built"
      />
    </div>
  );
}

function FloatingCard({ className, delay, icon, label, value, unit }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5, type: 'spring', stiffness: 200 }}
      className={`absolute ${className} glass rounded-2xl px-4 py-3 shadow-xl metric-card z-10 min-w-[130px] border border-gray-200/80`}
    >
      <div className="flex items-center gap-2.5">
        <span className="text-lg">{icon}</span>
        <div>
          <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold leading-none mb-0.5">{label}</p>
          <p className="font-bold text-[#0A0A0A] text-sm leading-none">
            {value}<span className="text-xs font-medium text-gray-400">{unit}</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
}
