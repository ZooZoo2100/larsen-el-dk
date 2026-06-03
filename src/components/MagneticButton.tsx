'use client';

import { motion } from 'framer-motion';
import { useRef, useState } from 'react';

export default function MagneticButton({ children, href, className = '' }: { children: React.ReactNode, href?: string, className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const mouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { width, height, left, top } = ref.current!.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.3, y: y * 0.3 });
  };

  const mouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const content = (
    <motion.div
      ref={ref}
      onMouseMove={mouseMove}
      onMouseLeave={mouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className={`inline-block ${className}`}
      style={{ display: 'inline-block' }}
    >
      {children}
    </motion.div>
  );

  if (href) {
    return <a href={href} style={{ display: 'inline-block' }}>{content}</a>;
  }

  return content;
}
