import { motion } from 'framer-motion';

export default function DarkStripBanner() {
  return (
    <section className="bg-[#0A0A0A] text-white py-12 border-y border-white/10 relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-32 bg-[#0066FF]/20 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-32 bg-emerald-500/15 blur-3xl pointer-events-none rounded-full" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Available for Opportunities</span>
          </div>
          <h3 className="text-xl md:text-2xl font-black text-white tracking-tight">
            Actively seeking Software Engineering Internships & Full-Time Jobs.
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {[
            { label: 'Open for Internships', highlight: true },
            { label: 'Full-Time Roles', highlight: true },
            { label: 'BICT (Hons)', highlight: false },
            { label: '10+ Projects', highlight: false },
          ].map((pill, i) => (
            <motion.span
              key={pill.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all duration-300 ${
                pill.highlight
                  ? 'bg-[#0066FF] text-white border-[#0066FF] shadow-lg shadow-[#0066FF]/20'
                  : 'bg-white/5 text-gray-300 border-white/15 hover:border-white/30'
              }`}
            >
              {pill.label}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
