'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function Footer() {
  const footerRef = useRef<HTMLFooterElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const footerElements = footerRef.current?.querySelectorAll('[data-fade-in]');
      if (footerElements) {
        gsap.fromTo(
          footerElements,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const currentYear = new Date().getFullYear();

  return (
    <footer
      ref={footerRef}
      className="border-t border-primary border-opacity-10 bg-background py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div data-fade-in>
            <h3 className="font-bold text-foreground mb-4">Sakyds</h3>
            <p className="text-sm text-muted-foreground">
              Full-stack developer creating beautiful digital experiences.
            </p>
          </div>

          <div data-fade-in>
            <h4 className="font-semibold text-foreground mb-4 text-sm">Navigation</h4>
            <ul className="space-y-2 text-sm">
              {['About', 'Projects', 'Skills', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div data-fade-in>
            <h4 className="font-semibold text-foreground mb-4 text-sm">Resources</h4>
            <ul className="space-y-2 text-sm">
              {['Resume', 'Blog', 'GitHub', 'Codepen'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div data-fade-in>
            <h4 className="font-semibold text-foreground mb-4 text-sm">Follow</h4>
            <ul className="space-y-2 text-sm">
              {['Twitter', 'LinkedIn', 'GitHub'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-primary border-opacity-10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Sakyds. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Crafted with creativity and code.
          </p>
        </div>
      </div>
    </footer>
  );
}
