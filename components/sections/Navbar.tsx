'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Navbar() {
  const navRef = useRef<HTMLNavElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  let lastScrollY = 0;

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (navRef.current) {
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          // Scrolling down - hide navbar
          gsap.to(navRef.current, {
            y: -100,
            opacity: 0,
            pointerEvents: 'none',
            duration: 0.3,
          });
          setIsVisible(false);
        } else {
          // Scrolling up - show navbar
          gsap.to(navRef.current, {
            y: 0,
            opacity: 1,
            pointerEvents: 'auto',
            duration: 0.3,
          });
          setIsVisible(true);
        }
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-40 glass px-6 py-4 transition-all duration-300"
      style={{
        background: 'rgba(10, 14, 39, 0.8)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(0, 212, 255, 0.1)',
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-bold text-sm"
            style={{
              boxShadow: '0 0 20px var(--glow)',
            }}
          >
            SK
          </div>
          <span className="font-bold text-foreground hidden sm:inline">Sakyds</span>
        </div>

        <div className="flex items-center gap-8">
          <div className="hidden md:flex gap-6">
            {['About', 'Projects', 'Skills', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </div>

          <button
            className="px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300 text-primary border border-primary hover:bg-primary hover:text-primary-foreground"
            style={{
              boxShadow: '0 0 15px var(--glow)',
            }}
          >
            Resume
          </button>
        </div>
      </div>
    </nav>
  );
}
