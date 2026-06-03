'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName.toLowerCase() === 'a' || target.tagName.toLowerCase() === 'button' || target.closest('a') || target.closest('button')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Return null on server-side
  if (typeof window === 'undefined') return null;

  return (
    <>
      {/* 
        Only hide native cursor on devices that actually support hover (desktop).
        The custom cursor will also only appear when the mouse actually moves.
      */}
      <style dangerouslySetInnerHTML={{__html: `
        @media (hover: hover) and (pointer: fine) {
          body, a, button { cursor: none !important; }
        }
      `}} />
      
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '8px',
          height: '8px',
          backgroundColor: 'var(--accent)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          // Hide on mobile (devices without fine pointer)
          display: typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches ? 'none' : 'block'
        }}
        animate={{
          x: mousePosition.x - 4, // Center by subtracting half width
          y: mousePosition.y - 4, // Center by subtracting half height
          scale: isHovering ? 0 : 1,
        }}
        transition={{ type: 'tween', ease: 'backOut', duration: 0.1 }}
      />
      
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '40px',
          height: '40px',
          border: '1.5px solid var(--accent)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9998,
          display: typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches ? 'none' : 'block'
        }}
        animate={{
          x: mousePosition.x - 20, // Center by subtracting half width
          y: mousePosition.y - 20, // Center by subtracting half height
          scale: isHovering ? 1.5 : 1,
          backgroundColor: isHovering ? 'rgba(194, 27, 50, 0.1)' : 'transparent',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25, mass: 0.5 }}
      />
    </>
  );
}
