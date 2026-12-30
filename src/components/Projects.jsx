import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronDown, ExternalLink, Github, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function ProjectPreviewGraphic({ type, index }) {
  return (
    <div
      className="relative flex h-56 sm:h-64 w-full items-center justify-center overflow-hidden rounded-2xl border"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <svg
        viewBox="0 0 420 240"
        className="h-full w-full transition-transform duration-700 group-hover:scale-105"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`projGrad-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--accent-secondary)" stopOpacity="0.10" />
          </linearGradient>
        </defs>

        {/* Subtle grid */}
        <path
          d="M0 60 H420 M0 120 H420 M0 180 H420 M105 0 V240 M210 0 V240 M315 0 V240"
          stroke="var(--border-subtle)"
          strokeWidth="1"
        />

        {type === 'geometric' && (
          <>
            <rect
              x="70"
              y="38"
              width="280"
              height="164"
              rx="14"
              fill={`url(#projGrad-${index})`}
              stroke="var(--accent-primary)"
              strokeWidth="1.5"
            />
            <rect
              x="92"
              y="60"
              width="120"
              height="12"
              rx="6"
              fill="var(--accent-primary)"
              fillOpacity="0.65"
            />
            <rect
              x="92"
              y="84"
              width="236"
              height="80"
              rx="10"
              stroke="var(--border-strong)"
              fill="var(--bg-card)"
              fillOpacity="0.65"
            />
            <circle cx="310" cy="66" r="6" fill="var(--accent-secondary)" />
          </>
        )}

        {type === 'network' && (
          <>
            <line x1="95" y1="165" x2="210" y2="72" stroke="var(--accent-primary)" strokeWidth="1.5" />
            <line x1="210" y1="72" x2="325" y2="155" stroke="var(--accent-secondary)" strokeWidth="1.5" />
            <line x1="95" y1="165" x2="325" y2="155" stroke="var(--border-strong)" strokeDasharray="5 5" />
            <circle cx="210" cy="72" r="26" fill={`url(#projGrad-${index})`} stroke="var(--accent-primary)" strokeWidth="1.5" />
            <circle cx="95" cy="165" r="18" fill="var(--bg-card)" stroke="var(--accent-secondary)" strokeWidth="1.5" />
            <circle cx="325" cy="155" r="20" fill="var(--bg-card)" stroke="var(--accent-primary)" strokeWidth="1.5" />
          </>
        )}

        {type === 'layers' && (
          <>
            <polygon
              points="210,42 330,96 210,150 90,96"
              fill={`url(#projGrad-${index})`}
              stroke="var(--accent-primary)"
              strokeWidth="1.5"
            />
            <polygon
              points="210,76 330,130 210,184 90,130"
              fill="var(--bg-card)"
              fillOpacity="0.5"
              stroke="var(--accent-secondary)"
              strokeWidth="1.5"
            />
            <polygon
              points="210,110 330,164 210,218 90,164"
              fill="none"
              stroke="var(--border-strong)"
              strokeDasharray="4 4"
            />
          </>
        )}
      </svg>

      <span
        className="absolute left-4 top-4 rounded-lg border px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-widest backdrop-blur-sm"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-secondary)',
        }}
      >
        Preview Placeholder • {index}
      </span>
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef(null);
  const [expandedId, setExpandedId] = useState('project-01');

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.project-reveal', {
          y: 34,
          opacity: 0,
          duration: 0.8,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });
      }, sectionRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-hidden border-t py-24 sm:py-32"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-secondary)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: 'var(--accent-primary)' }}>
              03 / Selected Works
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl" style={{ color: 'var(--text-primary)' }}>
              Project Showcase.
            </h2>
          </div>
          <div
            className="inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
            <span>Editable placeholder case studies ready for your builds</span>
          </div>
        </div>

        {/* Asymmetric Editorial Showcase */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {PROJECTS.map((project, idx) => {
            const isFeatured = idx === 0;
            const isExpanded = expandedId === project.id;

            return (
              <article
                key={project.id}
                className={`project-reveal theme-surface group rounded-3xl border p-6 sm:p-8 transition-all duration-300 ${
                  isFeatured ? 'lg:col-span-12' : 'lg:col-span-6'
                }`}
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: isExpanded ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div className={`grid grid-cols-1 gap-8 ${isFeatured ? 'lg:grid-cols-12 lg:items-center' : ''}`}>
                  {/* Preview Column */}
                  <div className={isFeatured ? 'lg:col-span-6' : ''}>
                    <ProjectPreviewGraphic type={project.accentType} index={project.index} />
                  </div>

                  {/* Content Column */}
                  <div className={isFeatured ? 'lg:col-span-6' : ''}>
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className="font-mono-tech text-xs uppercase tracking-widest"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        {project.index} / {project.category}
                      </span>
                      <div className="flex items-center gap-2">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`GitHub repository for ${project.title}`}
                          className="flex h-9 w-9 items-center justify-center rounded-xl border transition-colors"
                          style={{
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          <Github className="h-4 w-4" />
                        </a>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Live demo for ${project.title}`}
                          className="flex h-9 w-9 items-center justify-center rounded-xl border transition-colors"
                          style={{
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </div>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                      {project.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                      {project.description}
                    </p>

                    {/* Tech Labels */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-lg border px-2.5 py-1 font-mono-tech text-[11px]"
                          style={{
                            backgroundColor: 'var(--bg-secondary)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-primary)',
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Expandable Case Study Toggle */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-5" style={{ borderColor: 'var(--border-subtle)' }}>
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : project.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider cursor-pointer"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        <span>{isExpanded ? 'Hide Case Study' : 'Inspect Case Study'}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                        />
                      </button>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div
                            className="mt-5 rounded-2xl border p-4 sm:p-5"
                            style={{
                              backgroundColor: 'var(--bg-secondary)',
                              borderColor: 'var(--border-subtle)',
                            }}
                          >
                            <p className="font-mono-tech text-[11px] uppercase tracking-widest mb-3" style={{ color: 'var(--text-muted)' }}>
                              Architecture Highlights
                            </p>
                            <ul className="space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                              {project.highlights.map((item) => (
                                <li key={item} className="flex items-start gap-2.5">
                                  <span
                                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                                    style={{ backgroundColor: 'var(--accent-primary)' }}
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
