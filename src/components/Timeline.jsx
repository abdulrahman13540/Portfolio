import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, BookOpen, Briefcase, Medal, ShieldCheck } from 'lucide-react';
import { TIMELINE_ITEMS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const FILTERS = ['All', 'Education', 'Internships', 'Certifications', 'Achievements', 'Extracurriculars'];

const TYPE_ICONS = {
  Education: BookOpen,
  Internships: Briefcase,
  Certifications: ShieldCheck,
  Achievements: Medal,
  Extracurriculars: Award,
};

export default function Timeline() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const [filter, setFilter] = useState('All');

  const visibleItems =
    filter === 'All' ? TIMELINE_ITEMS : TIMELINE_ITEMS.filter((item) => item.type === filter);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        if (lineRef.current) {
          gsap.fromTo(
            lineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 65%',
                end: 'bottom 80%',
                scrub: true,
              },
            }
          );
        }
      }, sectionRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative overflow-hidden border-t py-24 sm:py-32"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-primary)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: 'var(--accent-primary)' }}>
              04 / Milestones &amp; Credentials
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl" style={{ color: 'var(--text-primary)' }}>
              Experience &amp; Achievements.
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter milestones">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className="theme-surface rounded-xl border px-3.5 py-2 text-xs font-semibold cursor-pointer transition-all"
                  style={{
                    backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-card)',
                    borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    color: active ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Progression Timeline */}
        <div className="relative pl-8 sm:pl-12">
          {/* Static Track */}
          <div
            aria-hidden="true"
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] rounded-full"
            style={{ backgroundColor: 'var(--border-subtle)' }}
          />
          {/* Scroll-driven Active Line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] origin-top rounded-full"
            style={{ backgroundColor: 'var(--accent-primary)' }}
          />

          <div className="space-y-6">
            {visibleItems.map((item) => {
              const Icon = TYPE_ICONS[item.type] || Award;
              return (
                <div key={item.id} className="relative">
                  {/* Timeline Node */}
                  <div
                    className="absolute -left-[27px] sm:-left-[39px] top-6 flex h-7 w-7 items-center justify-center rounded-full border"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      borderColor: 'var(--accent-primary)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </div>

                  <div
                    className="theme-surface rounded-2xl border p-6 sm:p-7 transition-all duration-300 hover:-translate-y-0.5"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      borderColor: 'var(--border-subtle)',
                      boxShadow: 'var(--shadow-card)',
                    }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="rounded-lg px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-widest font-semibold"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            color: 'var(--accent-primary)',
                          }}
                        >
                          {item.type}
                        </span>
                        <span className="font-mono-tech text-xs" style={{ color: 'var(--text-muted)' }}>
                          {item.period}
                        </span>
                      </div>
                      <span
                        className="rounded-full border px-3 py-1 font-mono-tech text-[10px] uppercase"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold sm:text-2xl" style={{ color: 'var(--text-primary)' }}>
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium" style={{ color: 'var(--accent-secondary)' }}>
                      {item.organization}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
