'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const sectionRef = useRef<HTMLSection>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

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

      // Form animation
      if (formRef.current) {
        gsap.fromTo(
          formRef.current,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            scrollTrigger: {
              trigger: formRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
            ease: 'power3.out',
            delay: 0.2,
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Here you would typically send the form data to a server
    console.log('Form submitted:', formState);

    // Animate submit
    if (formRef.current) {
      gsap.to(formRef.current, {
        scale: 0.95,
        duration: 0.2,
        yoyo: true,
        repeat: 1,
      });
    }

    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });

    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative min-h-screen py-24 px-4 sm:px-6 lg:px-8 bg-background overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary opacity-5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-accent opacity-5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto">
        <h2
          ref={titleRef}
          className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-4 text-foreground text-center"
          style={{
            letterSpacing: '-0.02em',
          }}
        >
          Let&apos;s Connect
        </h2>

        <p className="text-center text-muted-foreground mb-16 text-lg">
          Have a project in mind? Let&apos;s discuss how I can help bring your ideas to life.
        </p>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="glass p-8 rounded-xl space-y-6"
          style={{
            boxShadow: '0 0 30px rgba(0, 212, 255, 0.15)',
          }}
        >
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formState.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg bg-secondary border border-primary border-opacity-30 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:border-opacity-100 transition-all duration-300"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formState.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg bg-secondary border border-primary border-opacity-30 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:border-opacity-100 transition-all duration-300"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formState.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-3 rounded-lg bg-secondary border border-primary border-opacity-30 text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:border-opacity-100 transition-all duration-300 resize-none"
              placeholder="Tell me about your project..."
            />
          </div>

          <button
            type="submit"
            className="w-full px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105"
            style={{
              boxShadow: '0 0 30px var(--glow)',
            }}
          >
            {submitted ? 'Message Sent!' : 'Send Message'}
          </button>
        </form>

        {/* Social links */}
        <div className="mt-16 flex justify-center gap-6">
          {[
            { name: 'GitHub', icon: '🐙', url: '#' },
            { name: 'LinkedIn', icon: '💼', url: '#' },
            { name: 'Twitter', icon: '𝕏', url: '#' },
          ].map((social) => (
            <a
              key={social.name}
              href={social.url}
              className="p-4 rounded-lg glass border border-primary border-opacity-20 hover:border-opacity-100 transition-all duration-300 hover:shadow-lg"
              title={social.name}
            >
              <span className="text-2xl">{social.icon}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
