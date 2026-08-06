import { motion } from 'framer-motion';

const skills = [
  { label: 'React', color: '#61DAFB', bg: '#E8F9FD' },
  { label: 'TypeScript', color: '#3178C6', bg: '#EBF3FC' },
  { label: 'Node.js', color: '#68A063', bg: '#EBF7EA' },
  { label: 'Figma', color: '#F24E1E', bg: '#FEF0EC' },
  { label: 'Next.js', color: '#0A0A0A', bg: '#F0F0F0' },
  { label: 'Tailwind', color: '#06B6D4', bg: '#ECFAFB' },
  { label: 'Framer Motion', color: '#0066FF', bg: '#EBF2FF' },
];

export default function SkillBadges() {
  return (
    <div className="flex flex-wrap gap-2">
      {skills.map((skill, i) => (
        <motion.span
          key={skill.label}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 1.1 + i * 0.07,
            type: 'spring',
            stiffness: 300,
            damping: 20,
          }}
          className="tag-pill inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border select-none"
          style={{
            color: skill.color === '#0A0A0A' ? '#111827' : skill.color,
            backgroundColor: skill.bg,
            borderColor: `${skill.color}22`,
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: skill.color }}
          />
          {skill.label}
        </motion.span>
      ))}
    </div>
  );
}
