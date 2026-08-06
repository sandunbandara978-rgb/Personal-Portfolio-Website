import { motion } from 'framer-motion';

const skillGroups = [
  {
    category: 'Programming Languages',
    color: '#0066FF',
    bg: '#EBF2FF',
    icon: '💻',
    skills: [
      { name: 'JavaScript / TypeScript', level: 95 },
      { name: 'Python', level: 90 },
      { name: 'Java', level: 85 },
      { name: 'PHP', level: 82 },
      { name: 'C++ / C#', level: 80 },
    ],
  },
  {
    category: 'Frontend & Web',
    color: '#10B981',
    bg: '#ECFDF5',
    icon: '🖥️',
    skills: [
      { name: 'React.js / Next.js', level: 95 },
      { name: 'HTML5 & CSS3', level: 96 },
      { name: 'Tailwind CSS', level: 94 },
      { name: 'Vite & Webpack', level: 88 },
      { name: 'Responsive UI/UX Design', level: 92 },
    ],
  },
  {
    category: 'Backend & APIs',
    color: '#8B5CF6',
    bg: '#F5F3FF',
    icon: '⚙️',
    skills: [
      { name: 'Node.js & Express.js', level: 92 },
      { name: 'REST APIs Architecture', level: 94 },
      { name: 'Django Framework', level: 82 },
      { name: 'Authentication & Security', level: 88 },
      { name: 'WebSockets & Socket.io', level: 84 },
    ],
  },
  {
    category: 'Databases & Tools',
    color: '#F59E0B',
    bg: '#FFFBEB',
    icon: '🗄️',
    skills: [
      { name: 'PostgreSQL & MySQL', level: 92 },
      { name: 'MongoDB', level: 86 },
      { name: 'AWS Cloud Services', level: 85 },
      { name: 'Git, GitHub & Docker', level: 92 },
      { name: 'Postman & Figma', level: 90 },
    ],
  },
];

const coreProficiencies = [
  { label: 'Full-Stack Web', value: 95 },
  { label: 'Database Design', value: 90 },
  { label: 'Cloud & DevOps', value: 85 },
];

function SkillBar({ name, level, color, delay }) {
  return (
    <div className="mb-3 last:mb-0">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-medium text-gray-600">{name}</span>
        <span className="text-xs font-bold" style={{ color }}>{level}%</span>
      </div>
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ delay, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </div>
    </div>
  );
}

function RadialRing({ skill, index }) {
  const r = 36;
  const circ = 2 * Math.PI * r;
  const offset = circ - (skill.value / 100) * circ;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, type: 'spring', stiffness: 180 }}
      className="flex flex-col items-center gap-2"
    >
      <div className="relative w-20 h-20">
        <svg className="w-20 h-20 -rotate-90" viewBox="0 0 88 88">
          <circle cx="44" cy="44" r={r} stroke="#F0F0F0" strokeWidth="6" fill="none" />
          <motion.circle
            cx="44"
            cy="44"
            r={r}
            stroke="#0066FF"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            whileInView={{ strokeDashoffset: offset }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + index * 0.15, duration: 1.2, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-base font-black text-[#0A0A0A]">{skill.value}%</span>
        </div>
      </div>
      <span className="text-xs font-semibold text-gray-500 text-center leading-tight">{skill.label}</span>
    </motion.div>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="py-32 bg-[#FAFAFA] relative">
      <div className="absolute inset-0 dot-grid opacity-25 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs font-bold tracking-[0.2em] uppercase text-[#0066FF] mb-3 block"
            >
              Technical Stack
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-headline text-[#0A0A0A]"
            >
              Languages, frameworks &
              <br />
              <span className="gradient-text">software engineering tools.</span>
            </motion.h2>
          </div>

          <div className="flex gap-8">
            {coreProficiencies.map((s, i) => (
              <RadialRing key={s.label} skill={s} index={i} />
            ))}
          </div>
        </div>

        {/* Skill Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.12, duration: 0.7 }}
              className="bg-white rounded-3xl p-6 border border-gray-100 hover:border-transparent hover:shadow-xl transition-all duration-500"
            >
              <div
                className="inline-flex items-center gap-2.5 px-3 py-2 rounded-xl mb-5"
                style={{ backgroundColor: group.bg }}
              >
                <span className="text-lg">{group.icon}</span>
                <span className="text-sm font-bold" style={{ color: group.color }}>
                  {group.category}
                </span>
              </div>
              {group.skills.map((skill, j) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  color={group.color}
                  delay={i * 0.1 + j * 0.07}
                />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Tech Pills Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 pt-10 border-t border-gray-200/80"
        >
          <p className="text-xs text-gray-400 font-semibold tracking-widest uppercase text-center mb-6">
            Complete Technologies Mastered
          </p>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {[
              'React.js', 'Node.js', 'Express.js', 'JavaScript', 'TypeScript',
              'Python', 'Java', 'C++', 'C#', 'PHP', 'Django',
              'PostgreSQL', 'MySQL', 'MongoDB', 'REST APIs',
              'AWS', 'Docker', 'Git', 'GitHub', 'Figma', 'Postman'
            ].map((tool) => (
              <span
                key={tool}
                className="text-xs font-semibold px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-gray-700 hover:border-[#0066FF] hover:text-[#0066FF] transition-all duration-200 cursor-default shadow-sm"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
