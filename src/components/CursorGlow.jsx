import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function CursorGlow() {
  const [visible, setVisible] = useState(false);
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const springX = useSpring(mx, { stiffness: 80, damping: 20 });
  const springY = useSpring(my, { stiffness: 80, damping: 20 });

  useEffect(() => {
    const move = (e) => { setVisible(true); mx.set(e.clientX); my.set(e.clientY); };
    const leave = () => setVisible(false);
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseleave', leave);
    return () => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseleave', leave); };
  }, [mx, my]);

  return (
    <motion.div
      className="cursor-glow"
      style={{ left: springX, top: springY, opacity: visible ? 1 : 0 }}
    />
  );
}
