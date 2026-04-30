'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ImageModal } from '@/components/interactions/ImageModal';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'NuansPresens',
    description: 'A comprehensive attendance management system with real-time analytics and reporting.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Real-time'],
    image: 'https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=500&h=300&fit=crop',
    overlay: 'Smart Attendance System',
    link: '#',
  },
  {
    id: 2,
    title: 'Al-Quran Digital',
    description: 'Interactive digital Quran application with translations, tafsir, and bookmarking features.',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Audio'],
    image: 'https://images.unsplash.com/photo-1507842217343-583f20270319?w=500&h=300&fit=crop',
    overlay: 'Digital Religious Content',
    link: '#',
  },
  {
    id: 3,
    title: 'LarisKas POS',
    description: 'Modern point-of-sale system with inventory management and sales analytics.',
    tags: ['React', 'Firebase', 'Recharts', 'Real-time DB'],
    image: 'https://images.unsplash.com/photo-1590080876456-cd1d5f1f41b5?w=500&h=300&fit=crop',
    overlay: 'Advanced POS Platform',
    link: '#',
  },
];

export function Projects() {
  const sectionRef = useRef<HTMLSection>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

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

      // Project cards animation
      const projectCards = sectionRef.current?.querySelectorAll('[data-project-card]');
      if (projectCards) {
        gsap.fromTo(
          projectCards,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              toggleActions: 'play none none reverse',
            },
            ease: 'power3.out',
          }
        );
      }
    }, sectionRef);

    // Hover animations for project cards
    const cards = sectionRef.current?.querySelectorAll('[data-project-card]');
    cards?.forEach((card) => {
      card.addEventListener('mouseenter', () => {
        gsap.to(card, {
          y: -10,
          boxShadow: '0 20px 40px var(--glow)',
          duration: 0.3,
        });
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          y: 0,
          boxShadow: '0 0 30px rgba(0, 212, 255, 0.2)',
          duration: 0.3,
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <ImageModal
        isOpen={!!selectedImage}
        imageSrc={selectedImage?.src || ''}
        imageAlt={selectedImage?.alt || ''}
        onClose={() => setSelectedImage(null)}
      />
      <section
        ref={sectionRef}
        id="projects"
        className="relative min-h-screen py-24 px-4 sm:px-6 lg:px-8 bg-background overflow-hidden"
      >
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-accent opacity-5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <h2
          ref={titleRef}
          className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-16 text-foreground"
          style={{
            letterSpacing: '-0.02em',
          }}
        >
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              data-project-card
              className="group glass rounded-xl overflow-hidden transition-all duration-300 cursor-pointer"
              style={{
                boxShadow: '0 0 30px rgba(0, 212, 255, 0.2)',
              }}
            >
              {/* Project image */}
              <div
                className="relative h-48 overflow-hidden bg-secondary cursor-pointer"
                onClick={() => setSelectedImage({ src: project.image, alt: project.title })}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60" />
                
                {/* Overlay text */}
                <div className="absolute inset-0 flex items-end justify-start p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-sm font-semibold text-primary bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm">
                    {project.overlay}
                  </span>
                </div>
              </div>

              {/* Project content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-xs rounded-full bg-secondary text-primary border border-primary border-opacity-30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* View project link */}
                <a
                  href={project.link}
                  className="inline-block text-sm text-primary hover:text-accent transition-colors font-semibold"
                >
                  View Project →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
      </section>
    </>
  );
}
