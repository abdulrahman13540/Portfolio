import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code, Database, Layout, Server, Smartphone, Terminal } from 'lucide-react';
import { CORE_SKILLS, ENGINEERING_DOMAINS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const DOMAIN_ICONS = {
  'web-dev': Code,
  'responsive-design': Smartphone,
  'backend-dev': Server,
  'database-mgmt': Database,
  'ui-ux': Layout,
};

export default function Skills() {
  const sectionRef = useRef(null);
  const [hoveredSkill, setHoveredSkill] = useState(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.skill-card-anim', {
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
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

  const isConnected = (skillId) => {
    if (!hoveredSkill) return false;
    if (hoveredSkill === skillId) return true;
    const activeObj = CORE_SKILLS.find((s) => s.id === hoveredSkill);
    return activeObj?.connections.includes(skillId) ?? false;
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-hidden border-t py-24 sm:py-32"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-primary)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: 'var(--accent-primary)' }}>
              02 / Technical Architecture
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight sm:text-5xl" style={{ color: 'var(--text-primary)' }}>
              Languages, Systems &amp; Craft.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Hover any core technology below to inspect how the frontend, logic, and data layers interconnect.
          </p>
        </div>

        {/* Interactive Core Technologies Grid with SVG Connection Map */}
        <div className="relative mb-16">
          {/* Desktop Decorative Connection Line SVG */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 60"
            className="hidden lg:block w-full h-10 mb-2 overflow-visible"
            fill="none"
          >
            <line
              x1="100"
              y1="30"
              x2="900"
              y2="30"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            {[100, 300, 500, 700, 900].map((cx, idx) => {
              const skill = CORE_SKILLS[idx];
              const active = isConnected(skill.id);
              return (
                <g key={skill.id}>
                  <circle
                    cx={cx}
                    cy={30}
                    r={active ? 8 : 5}
                    fill={active ? 'var(--accent-primary)' : 'var(--bg-card)'}
                    stroke="var(--accent-primary)"
                    strokeWidth="2"
                    className="transition-all duration-300"
                  />
                </g>
              );
            })}
          </svg>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_SKILLS.map((skill) => {
              const highlighted = isConnected(skill.id);
              const isPrimaryHover = hoveredSkill === skill.id;
              return (
                <div
                  key={skill.id}
                  onMouseEnter={() => setHoveredSkill(skill.id)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  onFocus={() => setHoveredSkill(skill.id)}
                  onBlur={() => setHoveredSkill(null)}
                  tabIndex={0}
                  className="skill-card-anim theme-surface group relative flex flex-col justify-between rounded-2xl border p-6 cursor-default focus:outline-none focus-visible:ring-2"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: highlighted ? 'var(--accent-primary)' : 'var(--border-subtle)',
                    boxShadow: isPrimaryHover ? 'var(--shadow-glow)' : 'var(--shadow-card)',
                    transform: isPrimaryHover ? 'translateY(-4px)' : 'translateY(0)',
                    transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s, box-shadow 0.25s',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span
                        className="rounded-lg px-2.5 py-1 font-mono-tech text-[11px] font-medium"
                        style={{
                          backgroundColor: highlighted ? 'var(--accent-soft)' : 'var(--bg-secondary)',
                          color: highlighted ? 'var(--accent-primary)' : 'var(--text-muted)',
                        }}
                      >
                        {skill.codeTag}
                      </span>
                      <Terminal
                        className="h-4 w-4 transition-colors"
                        style={{ color: highlighted ? 'var(--accent-primary)' : 'var(--text-muted)' }}
                      />
                    </div>
                    <h3 className="font-display text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                      {skill.name}
                    </h3>
                    <p className="mt-1 font-mono-tech text-[11px] uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
                      {skill.category}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {skill.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t flex flex-wrap gap-1.5" style={{ borderColor: 'var(--border-subtle)' }}>
                    {skill.connections.map((conn) => (
                      <span
                        key={conn}
                        className="font-mono-tech text-[10px] uppercase px-2 py-0.5 rounded-md"
                        style={{
                          backgroundColor: 'var(--bg-secondary)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        ↔ {conn}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Engineering Domains */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ENGINEERING_DOMAINS.map((domain) => {
            const Icon = DOMAIN_ICONS[domain.id] || Code;
            return (
              <div
                key={domain.id}
                className="skill-card-anim theme-surface rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {domain.relatedSkills.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md px-2 py-0.5 font-mono-tech text-[10px]"
                        style={{
                          backgroundColor: 'var(--bg-card)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                  {domain.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {domain.summary}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
