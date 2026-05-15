import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Don't render on touch devices
    if ('ontouchstart' in window) return;

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };

    const onOver = (e) => {
      const t = e.target;
      setIsPointer(
        window.getComputedStyle(t).cursor === 'pointer' ||
        t.tagName === 'A' ||
        t.tagName === 'BUTTON' ||
        !!t.closest('a, button')
      );
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [visible]);

  if (typeof window !== 'undefined' && 'ontouchstart' in window) return null;

  return (
    <div className="hidden md:block">
      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none z-[9999]"
        style={{ backgroundColor: '#00f0ff' }}
        animate={{
          x: pos.x - 3,
          y: pos.y - 3,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: 'tween', duration: 0 }}
      />
      {/* Trailing ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9998]"
        style={{
          border: '1.5px solid',
          borderColor: isPointer ? 'rgba(0, 255, 65, 0.5)' : 'rgba(0, 240, 255, 0.35)',
          boxShadow: isPointer
            ? '0 0 12px rgba(0, 255, 65, 0.2), inset 0 0 12px rgba(0, 255, 65, 0.05)'
            : '0 0 8px rgba(0, 240, 255, 0.1)',
        }}
        animate={{
          x: pos.x - 16,
          y: pos.y - 16,
          scale: isPointer ? 1.6 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 180, damping: 18, mass: 0.15 }}
      />
    </div>
  );
}
