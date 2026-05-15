import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [clicking, setClicking] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };
    const down = () => setClicking(true);
    const up = () => setClicking(false);
    const enter = () => setVisible(true);
    const leave = () => setVisible(false);

    const addHoverListeners = () => {
      document.querySelectorAll('a, button, [role="button"], input, textarea, [class*="cursor-pointer"]').forEach((el) => {
        el.addEventListener('mouseenter', () => setHovering(true));
        el.addEventListener('mouseleave', () => setHovering(false));
      });
    };

    window.addEventListener('mousemove', move);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    document.addEventListener('mouseenter', enter);
    document.addEventListener('mouseleave', leave);

    // Re-attach hover listeners when DOM changes
    addHoverListeners();
    const observer = new MutationObserver(addHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
      document.removeEventListener('mouseenter', enter);
      document.removeEventListener('mouseleave', leave);
      observer.disconnect();
    };
  }, [visible]);

  // Hide on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <>
      {/* Dot (follows instantly) */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none mix-blend-difference"
        animate={{
          x: pos.x - 4,
          y: pos.y - 4,
          scale: clicking ? 0.5 : 1,
        }}
        transition={{ type: 'tween', duration: 0 }}
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          backgroundColor: '#00ff41',
          opacity: visible ? 1 : 0,
        }}
      />

      {/* Ring (follows with spring delay) */}
      <motion.div
        className="fixed top-0 left-0 z-[9998] pointer-events-none"
        animate={{
          x: pos.x - (hovering ? 24 : 18),
          y: pos.y - (hovering ? 24 : 18),
          width: hovering ? 48 : 36,
          height: hovering ? 48 : 36,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 250,
          damping: 20,
          mass: 0.5,
        }}
        style={{
          borderRadius: '50%',
          border: `1.5px solid ${hovering ? '#00d4ff' : 'rgba(0,255,65,0.5)'}`,
          backgroundColor: hovering
            ? 'rgba(0, 212, 255, 0.08)'
            : 'transparent',
          boxShadow: hovering
            ? '0 0 15px rgba(0,212,255,0.3), 0 0 30px rgba(0,212,255,0.1)'
            : '0 0 8px rgba(0,255,65,0.15)',
        }}
      />
    </>
  );
}
