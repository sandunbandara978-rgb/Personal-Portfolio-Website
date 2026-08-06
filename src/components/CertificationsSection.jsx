import { motion } from 'framer-motion';

const certifications = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    category: 'Cloud & Infrastructure',
    icon: '☁️',
    badgeColor: '#FF9900',
    bg: '#FFF8F0',
  },
  {
    title: 'Multi Cloud Network Associate',
    issuer: 'Multi-Cloud Architecture',
    category: 'Cloud & Infrastructure',
    icon: '🌐',
    badgeColor: '#0066FF',
    bg: '#EBF2FF',
  },
  {
    title: 'React: Creating & Hosting a Full-Stack Site',
    issuer: 'LinkedIn Learning',
    category: 'Full-Stack & Web',
    icon: '⚛️',
    badgeColor: '#61DAFB',
    bg: '#F0FBFF',
  },
  {
    title: 'Node.js Essential Training',
    issuer: 'LinkedIn Learning',
    category: 'Full-Stack & Web',
    icon: '🟢',
    badgeColor: '#68A063',
    bg: '#F0F9F0',
  },
  {
    title: 'Python Beginner Certification',
    issuer: 'University of Moratuwa (UOM)',
    category: 'Programming',
    icon: '🐍',
    badgeColor: '#306998',
    bg: '#F0F4FA',
  },
  {
    title: 'Networking Foundations: Networking Basics',
    issuer: 'Cisco / LinkedIn Learning',
    category: 'Networking & Systems',
    icon: '📡',
    badgeColor: '#0B5FFF',
    bg: '#F0F5FF',
  },
  {
    title: 'Learning Linux Command Line',
    issuer: 'Linux / Open Source',
    category: 'Networking & Systems',
    icon: '🐧',
    badgeColor: '#FCC624',
    bg: '#FFFDF0',
  },
  {
    title: 'Level Up: MySQL Database Development',
    issuer: 'LinkedIn Learning',
    category: 'Databases',
    icon: '🐬',
    badgeColor: '#00758F',
    bg: '#F0F9FA',
  },
  {
    title: 'Git Essential Training',
    issuer: 'GitHub / LinkedIn Learning',
    category: 'Tools & DevOps',
    icon: '🔀',
    badgeColor: '#F05032',
    bg: '#FFF2F0',
  },
  {
    title: 'Learning REST APIs Architecture',
    issuer: 'LinkedIn Learning',
    category: 'Full-Stack & Web',
    icon: '⚡',
    badgeColor: '#8B5CF6',
    bg: '#F5F3FF',
  },
];

export default function CertificationsSection() {
  return (
    <section id="certifications" className="py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-blue-50/40 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs font-bold tracking-[0.2em] uppercase text-[#0066FF] mb-3 block"
            >
              Verified Qualifications
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-headline text-[#0A0A0A]"
            >
              Certifications &
              <br />
              <span className="gradient-text">professional training.</span>
            </motion.h2>
          </div>
          <motion.a
            href="/Sandun_Bandara_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-[#0A0A0A] text-white text-xs font-semibold px-5 py-3 rounded-full hover:bg-[#0066FF] transition-all duration-300 shadow-md"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Verified CV (PDF)
          </motion.a>
        </div>

        {/* Certifications Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.06, duration: 0.6 }}
              className="p-6 rounded-3xl bg-[#FAFAFA] border border-gray-200/80 hover:border-transparent hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-sm border border-black/5"
                    style={{ backgroundColor: cert.bg }}
                  >
                    {cert.icon}
                  </div>
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full"
                    style={{ backgroundColor: cert.bg, color: cert.badgeColor }}
                  >
                    {cert.category}
                  </span>
                </div>

                <h3 className="font-bold text-base text-[#0A0A0A] mb-1.5 group-hover:text-[#0066FF] transition-colors">
                  {cert.title}
                </h3>
                <p className="text-xs text-gray-500 font-medium mb-4">{cert.issuer}</p>
              </div>

              <div className="pt-4 border-t border-gray-200/60 flex items-center justify-between text-xs font-semibold text-[#0066FF]">
                <span>Verified Credential</span>
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
