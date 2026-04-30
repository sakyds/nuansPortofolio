'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Framer Motion'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Firebase', 'REST APIs'],
  },
  {
    title: 'Tools & DevOps',
    skills: ['Git', 'Docker', 'Vercel', 'AWS', 'GitHub Actions', 'Figma'],
  },
  {
    title: 'Design & UX',
    skills: ['UI Design', 'Prototyping', 'Animation', 'Accessibility', 'Performance', 'SEO'],
  },
];

export function Skills() {
  const sectionRef = useRef<HTMLSection>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { opacity: 0, x: -50 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            scrollTrigger: {
              trigger: titleRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
            ease: 'power3.out',
          }
        );
      }

      // Skill cards animation
      const skillCards = sectionRef.current?.querySelectorAll('[data-skill-card]');
      if (skillCards) {
        gsap.fromTo(
          skillCards,
          { opacity: 0, scale: 0.9 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.15,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              toggleActions: 'play none none reverse',
            },
            ease: 'back.out(1.7)',
          }
        );
      }

      // Skill tags animation
      const skillTags = sectionRef.current?.querySelectorAll('[data-skill-tag]');
      if (skillTags) {
        gsap.fromTo(
          skillTags,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.05,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 50%',
              toggleActions: 'play none none reverse',
            },
            ease: 'power2.out',
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative min-h-screen py-24 px-4 sm:px-6 lg:px-8 bg-background overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-primary opacity-5 rounded-full blur-3xl -translate-x-1/2" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <h2
          ref={titleRef}
          className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-16 text-foreground"
          style={{
            letterSpacing: '-0.02em',
          }}
        >
          Skills & Expertise
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              data-skill-card
              className="glass p-8 rounded-xl hover:border-primary transition-colors duration-300"
              style={{
                border: '1px solid rgba(0, 212, 255, 0.1)',
                boxShadow: '0 0 20px rgba(0, 212, 255, 0.1)',
              }}
            >
              <h3 className="text-lg font-bold text-primary mb-6 glow-text">
                {category.title}
              </h3>

              <div className="space-y-3 flex flex-col">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    data-skill-tag
                    className="flex items-center gap-3 group cursor-pointer"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary opacity-60 group-hover:opacity-100 transition-opacity" />
                    <span className="text-muted-foreground group-hover:text-foreground transition-colors text-sm">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
