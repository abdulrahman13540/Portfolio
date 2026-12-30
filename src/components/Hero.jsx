import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import MagneticButton from './MagneticButton';
import HeroGraphics from './HeroGraphics';

export default function Hero() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.hero-stagger', {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
        });
        gsap.from('.hero-visual', {
          scale: 0.94,
          opacity: 0,
          duration: 1.0,
          delay: 0.2,
          ease: 'power3.out',
          clearProps: 'transform',
        });
      }, sectionRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 bg-architectural-grid"
    >
      {/* Theme-specific atmospheric radial glow */}
      <div aria-hidden="true" className="dark-luminous-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Metadata Strip */}
        <div
          className="hero-stagger mb-10 flex flex-wrap items-center justify-between gap-4 border-b pb-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-2.5">
            <span
              className="inline-flex h-2 w-2 rounded-full"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            />
            <span className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>
              {PROFILE.role}
            </span>
          </div>
          <span className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
            Trichy, India • M.I.E.T. Engineering College
          </span>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Expressive Typography */}
          <div className="lg:col-span-7">
            <div
              className="hero-stagger mb-6 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium"
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--accent-primary)',
              }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Dual-Theme Digital Portfolio</span>
            </div>

            <h1
              className="hero-stagger font-display text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.25rem] leading-[0.98]"
              style={{ color: 'var(--text-primary)' }}
            >
              {PROFILE.headline}
            </h1>

            <p
              className="hero-stagger mt-5 font-display text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl leading-snug"
              style={{ color: 'var(--accent-primary)' }}
            >
              {PROFILE.tagline}
            </p>

            <p
              className="hero-stagger mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--text-secondary)' }}
            >
              {PROFILE.supportingText}
            </p>

            {/* CTA Buttons */}
            <div className="hero-stagger mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#projects');
                }}
                className="group gap-2.5 rounded-2xl px-7 py-4 text-sm font-semibold shadow-sm transition-all duration-300"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--accent-contrast)',
                  boxShadow: 'var(--shadow-glow)',
                }}
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#contact');
                }}
                className="theme-surface group gap-2.5 rounded-2xl border px-7 py-4 text-sm font-semibold transition-all duration-300"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>

            {/* Quick Editorial Index */}
            <div
              className="hero-stagger mt-14 grid grid-cols-3 gap-4 border-t pt-6 sm:max-w-lg"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  Degree
                </p>
                <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                  B.E. CSE
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  Startup
                </p>
                <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Zetabyt
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  Core Stack
                </p>
                <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Full-Stack
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Original Graphic Composition + Profile Photo Placeholder */}
          <div className="hero-visual relative lg:col-span-5 flex items-center justify-center">
            <div className="relative w-full max-w-[440px]">
              {/* Interactive SVG Backdrop */}
              <HeroGraphics />

              {/* Profile Photograph Card centered over the composition */}
              <div
                className="theme-surface absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[58%] aspect-[4/5] rounded-3xl border p-2.5 backdrop-blur-md"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-strong)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div className="relative h-full w-full overflow-hidden rounded-2xl">
                  <img
                    src={`${import.meta.env.BASE_URL}profile.jpeg`}
                    alt="Abdul Rahman M"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
