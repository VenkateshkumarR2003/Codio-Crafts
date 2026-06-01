import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

export const useSplitText = (options = {}) => {
  const ref = useRef(null);
  
  useEffect(() => {
    if (!ref.current) return;
    
    // Slight delay to ensure fonts are loaded
    const timeout = setTimeout(() => {
      const text = new SplitType(ref.current, {
        types: options.types || 'lines, words',
        lineClass: 'line-wrapper',
        wordClass: 'word-inner',
      });
      
      if (options.animate !== false) {
        gsap.fromTo(
          text.words,
          { 
            y: options.y || 100, 
            opacity: options.opacity || 0,
            rotationZ: options.rotation || 5,
          },
          {
            y: 0,
            opacity: 1,
            rotationZ: 0,
            duration: options.duration || 1.2,
            stagger: options.stagger || 0.03,
            ease: options.ease || 'power4.out',
            scrollTrigger: options.scrollTrigger ? {
              trigger: ref.current,
              start: options.start || 'top 85%',
              once: true,
            } : null,
            delay: options.delay || 0,
          }
        );
      }
    }, 100);

    return () => clearTimeout(timeout);
  }, []);

  return ref;
};

export const useReveal = (options = {}) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.fromTo(
      ref.current,
      {
        y: options.y || 50,
        opacity: options.opacity !== undefined ? options.opacity : 0,
        scale: options.scale || 1,
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: options.duration || 1,
        ease: options.ease || 'power3.out',
        delay: options.delay || 0,
        scrollTrigger: options.scrollTrigger !== false ? {
          trigger: ref.current,
          start: options.start || 'top 85%',
          once: true,
        } : null,
      }
    );
  }, []);

  return ref;
};
