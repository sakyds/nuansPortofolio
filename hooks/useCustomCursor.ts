import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface CursorPosition {
  x: number;
  y: number;
}

export function useCustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState<CursorPosition>({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });

      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          x: e.clientX - 20,
          y: e.clientY - 20,
          duration: 0.6,
          ease: 'power2.out',
        });
      }

      if (dotRef.current) {
        gsap.to(dotRef.current, {
          x: e.clientX - 4,
          y: e.clientY - 4,
          duration: 0.1,
        });
      }
    };

    const handleMouseEnterInteractive = (e: Event) => {
      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          scale: 2.5,
          opacity: 0.5,
          duration: 0.3,
        });
      }
    };

    const handleMouseLeaveInteractive = () => {
      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          scale: 1,
          opacity: 1,
          duration: 0.3,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    const interactiveElements = document.querySelectorAll(
      'button, a, [data-interactive], input, textarea'
    );

    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnterInteractive);
      el.addEventListener('mouseleave', handleMouseLeaveInteractive);
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnterInteractive);
        el.removeEventListener('mouseleave', handleMouseLeaveInteractive);
      });
    };
  }, []);

  return { cursorRef, dotRef };
}
