import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimation(
  callback: (context: ScrollTrigger) => void,
  dependencies?: React.DependencyList
) {
  const triggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const element = document.querySelector('[data-scroll-trigger]');
    if (!element) return;

    triggerRef.current = ScrollTrigger.create({
      trigger: element,
      onEnter: () => callback(triggerRef.current!),
      onEnterBack: () => callback(triggerRef.current!),
    });

    return () => {
      triggerRef.current?.kill();
    };
  }, dependencies);

  return triggerRef;
}

export function useParallax(element: React.RefObject<HTMLElement>, strength = 1) {
  useEffect(() => {
    if (!element.current) return;

    gsap.to(element.current, {
      y: (i) => ScrollTrigger.getVelocity() * strength,
      scrollTrigger: {
        trigger: element.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 0.6,
        markers: false,
      },
    });
  }, [element, strength]);
}

export function useRevealOnScroll(element: React.RefObject<HTMLElement>, options = {}) {
  useEffect(() => {
    if (!element.current) return;

    const defaults = {
      duration: 0.8,
      opacity: 0,
      y: 50,
      stagger: 0.1,
      ease: 'power3.out',
    };

    const config = { ...defaults, ...options };

    gsap.fromTo(
      element.current,
      {
        opacity: config.opacity,
        y: config.y,
      },
      {
        opacity: 1,
        y: 0,
        duration: config.duration,
        stagger: config.stagger,
        ease: config.ease,
        scrollTrigger: {
          trigger: element.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [element, options]);
}
