import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, GraduationCap, Layers } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const ABOUT_TABS = [
  {
    id: 'journey',
    label: 'Development Journey',
    icon: Compass,
    heading: 'Curious builder turning concepts into structured software.',
    body: 'My journey in software development began with a curiosity for how digital products work beneath the surface. From writing clean semantic HTML and expressive CSS to architecting interactive JavaScript interfaces and Python/SQL backends, I focus on building software that is purposeful, fast, and intuitive.',
  },
  {
    id: 'education',
    label: 'Academic Foundation',
    icon: GraduationCap,
    heading: `${PROFILE.education.degree} at ${PROFILE.education.institution}.`,
    body: `Currently pursuing my undergraduate degree in Computer Science and Engineering in ${PROFILE.education.location}. My coursework and hands-on projects strengthen my understanding of algorithms, database management, and modern full-stack web engineering.`,
  },
  {
    id: 'craft',
    label: 'Mindset & Strategy',
    icon: Layers,
    heading: 'Strategic thinking shaped by chess, martial arts, and entrepreneurship.',
    body: 'Beyond code, winning the college house chess team championship and earning a Karate Green Belt taught me patience, pattern recognition, and disciplined execution—principles I bring directly into founding Zetabyt and crafting digital experiences.',
  },
];

export default function About() {
  const sectionRef = useRef(null);
  const [activeTab, setActiveTab] = useState('journey');

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.about-reveal', {
          y: 36,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        });
      }, sectionRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const currentTab = ABOUT_TABS.find((t) => t.id === activeTab) || ABOUT_TABS[0];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-t py-24 sm:py-32"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-secondary)',
      }}
    >
      {/* Oversized Editorial Background Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none font-display text-[18vw] font-extrabold leading-none tracking-tighter opacity-[0.035] absolute -top-6 right-0"
        style={{ color: 'var(--text-primary)' }}
      >
        ABOUT
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="about-reveal mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: 'var(--accent-primary)' }}>
              01 / Editorial Profile
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl" style={{ color: 'var(--text-primary)' }}>
              Engineering with clarity &amp; intent.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Balancing academic computer science rigor with hands-on product creation and entrepreneurial execution.
          </p>
        </div>

        {/* Asymmetric Content Blocks */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left: Custom Geometric Blueprint Card */}
          <div className="about-reveal lg:col-span-5">
            <div
              className="theme-surface relative overflow-hidden rounded-3xl border p-6 sm:p-8"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              {/* Custom SVG Architectural Diagram */}
              <svg
                viewBox="0 0 360 220"
                className="w-full h-auto mb-6"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect
                  x="12"
                  y="12"
                  width="336"
                  height="196"
                  rx="16"
                  stroke="var(--border-strong)"
                  strokeDasharray="6 6"
                />
                <circle cx="96" cy="110" r="54" stroke="var(--accent-primary)" strokeWidth="1.5" strokeOpacity="0.65" />
                <circle cx="180" cy="110" r="54" stroke="var(--accent-secondary)" strokeWidth="1.5" strokeOpacity="0.65" />
                <circle cx="264" cy="110" r="54" stroke="var(--text-muted)" strokeWidth="1.25" strokeOpacity="0.45" />
                <line x1="42" y1="110" x2="318" y2="110" stroke="var(--border-subtle)" strokeWidth="1" />
                <circle cx="96" cy="110" r="5" fill="var(--accent-primary)" />
                <circle cx="180" cy="110" r="5" fill="var(--accent-secondary)" />
                <circle cx="264" cy="110" r="5" fill="var(--text-primary)" />
              </svg>

              <div className="space-y-4">
                <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--border-subtle)' }}>
                  <span className="font-mono-tech text-xs" style={{ color: 'var(--text-muted)' }}>
                    INSTITUTION
                  </span>
                  <span className="text-sm font-semibold text-right" style={{ color: 'var(--text-primary)' }}>
                    M.I.E.T. Engineering College
                  </span>
                </div>
                <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--border-subtle)' }}>
                  <span className="font-mono-tech text-xs" style={{ color: 'var(--text-muted)' }}>
                    DISCIPLINE
                  </span>
                  <span className="text-sm font-semibold text-right" style={{ color: 'var(--text-primary)' }}>
                    B.E. Computer Science
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs" style={{ color: 'var(--text-muted)' }}>
                    VENTURE
                  </span>
                  <span className="text-sm font-semibold" style={{ color: 'var(--accent-primary)' }}>
                    Founder of Zetabyt
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Editorial Tabs */}
          <div className="about-reveal lg:col-span-7">
            <div className="flex flex-wrap gap-2.5 mb-8" role="tablist" aria-label="About Abdul Rahman">
              {ABOUT_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className="theme-surface inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold cursor-pointer transition-all"
                    style={{
                      backgroundColor: isActive ? 'var(--accent-primary)' : 'var(--bg-card)',
                      borderColor: isActive ? 'var(--accent-primary)' : 'var(--border-subtle)',
                      color: isActive ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                    }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              className="theme-surface min-h-[240px] rounded-3xl border p-7 sm:p-10"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-mono-tech text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--accent-primary)' }}>
                    {currentTab.label}
                  </p>
                  <h3 className="font-display text-2xl font-bold leading-snug sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
                    {currentTab.heading}
                  </h3>
                  <p className="mt-5 text-base leading-relaxed sm:text-lg" style={{ color: 'var(--text-secondary)' }}>
                    {currentTab.body}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
