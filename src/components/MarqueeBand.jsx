import { motion } from 'framer-motion';

const items = [
  'React', '✦', 'Next.js', '✦', 'TypeScript', '✦', 'Figma', '✦',
  'Framer Motion', '✦', 'Node.js', '✦', 'Design Systems', '✦',
  'Tailwind CSS', '✦', 'GraphQL', '✦', 'Three.js', '✦',
  'Performance', '✦', 'Accessibility', '✦', 'Open Source', '✦',
];

export default function MarqueeBand() {
  const doubled = [...items, ...items];
  return (
    <div className="bg-[#0A0A0A] border-y border-white/5 py-4 overflow-hidden select-none">
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((item, i) => (
          <span key={i} className={`text-sm font-semibold flex-shrink-0 ${item === '✦' ? 'text-[#0066FF]' : 'text-gray-500'}`}>
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
