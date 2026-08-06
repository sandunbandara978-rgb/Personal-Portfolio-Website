import { motion } from 'framer-motion';

const certifications = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    category: 'Cloud & Infrastructure',
    icon: '☁️',
    badgeColor: '#FF9900',
    bg: '#FFF8F0',
    verifyUrl: 'https://www.linkedin.com/in/sandun-bandara-441a73220/details/certifications/',
    courseUrl: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
    platform: 'AWS / Credly',
  },
  {
    title: 'Multi Cloud Network Associate',
    issuer: 'Aviatrix / Multi-Cloud Architecture',
    category: 'Cloud & Infrastructure',
    icon: '🌐',
    badgeColor: '#0066FF',
    bg: '#EBF2FF',
    verifyUrl: 'https://www.linkedin.com/in/sandun-bandara-441a73220/details/certifications/',
    courseUrl: 'https://aviatrix.com/ace-multicloud-networking-training/',
    platform: 'Aviatrix ACE',
  },
  {
    title: 'React: Creating & Hosting a Full-Stack Site',
    issuer: 'LinkedIn Learning',
    category: 'Full-Stack & Web',
    icon: '⚛️',
    badgeColor: '#61DAFB',
    bg: '#F0FBFF',
    verifyUrl: 'https://www.linkedin.com/in/sandun-bandara-441a73220/details/certifications/',
    courseUrl: 'https://www.linkedin.com/learning/react-creating-and-hosting-a-full-stack-site',
    platform: 'LinkedIn Learning',
  },
  {
    title: 'Node.js Essential Training',
    issuer: 'LinkedIn Learning',
    category: 'Full-Stack & Web',
    icon: '🟢',
    badgeColor: '#68A063',
    bg: '#F0F9F0',
    verifyUrl: 'https://www.linkedin.com/in/sandun-bandara-441a73220/details/certifications/',
    courseUrl: 'https://www.linkedin.com/learning/node-js-essential-training',
    platform: 'LinkedIn Learning',
  },
  {
    title: 'Python Beginner Certification',
    issuer: 'University of Moratuwa (UOM)',
    category: 'Programming',
    icon: '🐍',
    badgeColor: '#306998',
    bg: '#F0F4FA',
    verifyUrl: 'https://www.linkedin.com/in/sandun-bandara-441a73220/details/certifications/',
    courseUrl: 'https://open.uom.lk/',
    platform: 'UOM Open Learning',
  },
  {
    title: 'Networking Foundations: Networking Basics',
    issuer: 'LinkedIn Learning',
    category: 'Networking & Systems',
    icon: '📡',
    badgeColor: '#0B5FFF',
    bg: '#F0F5FF',
    verifyUrl: 'https://www.linkedin.com/in/sandun-bandara-441a73220/details/certifications/',
    courseUrl: 'https://www.linkedin.com/learning/networking-foundations-networking-basics',
    platform: 'LinkedIn Learning',
  },
  {
    title: 'Learning Linux Command Line',
    issuer: 'LinkedIn Learning',
    category: 'Networking & Systems',
    icon: '🐧',
    badgeColor: '#FCC624',
    bg: '#FFFDF0',
    verifyUrl: 'https://www.linkedin.com/in/sandun-bandara-441a73220/details/certifications/',
    courseUrl: 'https://www.linkedin.com/learning/learning-linux-command-line',
    platform: 'LinkedIn Learning',
  },
  {
    title: 'Level Up: MySQL Database Development',
    issuer: 'LinkedIn Learning',
    category: 'Databases',
    icon: '🐬',
    badgeColor: '#00758F',
    bg: '#F0F9FA',
    verifyUrl: 'https://www.linkedin.com/in/sandun-bandara-441a73220/details/certifications/',
    courseUrl: 'https://www.linkedin.com/learning/level-up-mysql',
    platform: 'LinkedIn Learning',
  },
  {
    title: 'Git Essential Training',
    issuer: 'LinkedIn Learning',
    category: 'Tools & DevOps',
    icon: '🔀',
    badgeColor: '#F05032',
    bg: '#FFF2F0',
    verifyUrl: 'https://www.linkedin.com/in/sandun-bandara-441a73220/details/certifications/',
    courseUrl: 'https://www.linkedin.com/learning/git-essential-training',
    platform: 'LinkedIn Learning',
  },
  {
    title: 'Learning REST APIs Architecture',
    issuer: 'LinkedIn Learning',
    category: 'Full-Stack & Web',
    icon: '⚡',
    badgeColor: '#8B5CF6',
    bg: '#F5F3FF',
    verifyUrl: 'https://www.linkedin.com/in/sandun-bandara-441a73220/details/certifications/',
    courseUrl: 'https://www.linkedin.com/learning/learning-rest-apis',
    platform: 'LinkedIn Learning',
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

          <div className="flex flex-wrap gap-3">
            <motion.a
              href="https://www.linkedin.com/in/sandun-bandara-441a73220/details/certifications/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-[#0A66C2] text-white text-xs font-semibold px-5 py-3 rounded-full hover:bg-[#004182] transition-all duration-300 shadow-md"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              Verify All on LinkedIn
            </motion.a>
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
              Download CV (PDF)
            </motion.a>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <motion.a
              key={cert.title}
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.06, duration: 0.6 }}
              className="p-6 rounded-3xl bg-[#FAFAFA] border border-gray-200/80 hover:border-transparent hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between cursor-pointer"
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
                <p className="text-xs text-gray-500 font-medium mb-1">{cert.issuer}</p>
                <p className="text-[11px] text-gray-400 italic">
                  Issued via {cert.platform}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-gray-200/60 flex items-center justify-between text-xs font-semibold text-[#0066FF]">
                <span className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Click to Verify on LinkedIn
                </span>
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Verification Provenance Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 pt-8 border-t border-gray-200/80 text-center"
        >
          <p className="text-xs text-gray-400 max-w-2xl mx-auto leading-relaxed">
            All certifications are publicly listed and verifiable on my{' '}
            <a
              href="https://www.linkedin.com/in/sandun-bandara-441a73220/details/certifications/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0066FF] font-semibold hover:underline"
            >
              LinkedIn Profile → Licenses & Certifications
            </a>
            . Click any certificate above to verify its authenticity directly on LinkedIn.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
