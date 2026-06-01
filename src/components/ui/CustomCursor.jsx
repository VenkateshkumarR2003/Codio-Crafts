import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);

  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);

  // Ring follows with spring lag
  const rx = useSpring(mx, { damping: 22, stiffness: 160, mass: 0.7 });
  const ry = useSpring(my, { damping: 22, stiffness: 160, mass: 0.7 });

  useEffect(() => {
    const move = (e) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };

    const enter = () => {
      dotRef.current?.classList.add('hovered');
      ringRef.current?.classList.add('hovered');
    };
    const leave = () => {
      dotRef.current?.classList.remove('hovered');
      ringRef.current?.classList.remove('hovered');
    };

    window.addEventListener('mousemove', move, { passive: true });

    // Attach hover detection to all interactive elements
    const attach = () => {
      document.querySelectorAll('a, button, select, input, textarea, [data-cursor]').forEach(el => {
        el.addEventListener('mouseenter', enter);
        el.addEventListener('mouseleave', leave);
      });
    };

    attach();

    // Watch for new elements added to DOM
    const observer = new MutationObserver(attach);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', move);
      observer.disconnect();
    };
  }, [mx, my]);

  return (
    <>
      {/* Dot — snaps instantly */}
      <motion.div
        ref={dotRef}
        id="cursor-dot"
        style={{
          x: mx,
          y: my,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />

      {/* Ring — springs behind */}
      <motion.div
        ref={ringRef}
        id="cursor-ring"
        style={{
          x: rx,
          y: ry,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
    </>
  );
}
