'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLSection>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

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

      // Content stagger animation
      if (contentRef.current) {
        const paragraphs = contentRef.current.querySelectorAll('p');
        gsap.fromTo(
          paragraphs,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
            ease: 'power3.out',
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-screen py-24 px-4 sm:px-6 lg:px-8 bg-background overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary opacity-5 rounded-full blur-3xl -translate-y-1/2" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <h2
          ref={titleRef}
          className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-16 text-foreground"
          style={{
            letterSpacing: '-0.02em',
          }}
        >
          About Me
        </h2>

        <div ref={contentRef} className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed text-balance">
              I&apos;m a full-stack developer passionate about creating beautiful, functional digital experiences. With expertise in modern web technologies and a keen eye for design, I transform ideas into compelling interactive products.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed text-balance">
              My journey in tech began with a curiosity about how things work. Today, I specialize in building scalable applications using React, Next.js, and TypeScript, while maintaining a strong focus on user experience and performance.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed text-balance">
              When I&apos;m not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing my knowledge with the developer community.
            </p>
          </div>

          <div className="glass p-8 rounded-xl">
            <h3 className="text-xl font-semibold text-primary mb-6 glow-text">Key Skills</h3>
            <ul className="space-y-4">
              {[
                'Frontend: React, Next.js, TypeScript, Tailwind CSS',
                'Backend: Node.js, Express, PostgreSQL, Supabase',
                'Tools: Git, Docker, Vercel, AWS',
                'Design: Figma, UI/UX Principles, GSAP Animations',
                'Architecture: REST APIs, Database Design, Scalability',
              ].map((skill, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-primary mt-1">▸</span>
                  <span className="text-muted-foreground">{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
