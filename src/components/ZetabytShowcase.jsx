import { ArrowUpRight, Globe, Zap } from 'lucide-react';
import { ZETABYT_DATA } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

export default function ZetabytShowcase() {
  return (
    <section
      id="zetabyt"
      className="relative overflow-hidden border-t py-24 sm:py-32"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-secondary)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div
          className="theme-surface relative overflow-hidden rounded-[2rem] border p-8 sm:p-12 lg:p-16"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-strong)',
            boxShadow: 'var(--shadow-glow)',
          }}
        >
          {/* Decorative Brand-Inspired Geometric SVG Background */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 400"
            className="pointer-events-none absolute -right-16 -top-16 h-[340px] w-[480px] opacity-25"
            fill="none"
          >
            <path
              d="M120 80 H460 L220 320 H520"
              stroke="var(--accent-primary)"
              strokeWidth="2"
              strokeDasharray="8 8"
              className="animate-dash-flow"
            />
            <circle cx="460" cy="80" r="10" fill="var(--accent-primary)" />
            <circle cx="220" cy="320" r="10" fill="var(--accent-secondary)" />
          </svg>

          <div className="relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left: Zetabyt Brand & Identity */}
            <div className="lg:col-span-6">
              <div className="mb-6 flex items-center gap-4">
                {/* Animated Zetabyt SVG Logo Mark */}
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    borderColor: 'var(--accent-primary)',
                  }}
                >
                  <svg viewBox="0 0 40 40" className="h-8 w-8" fill="none" aria-hidden="true">
                    <path
                      d="M9 11 H31 L11 29 H31"
                      stroke="var(--accent-primary)"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="31" cy="11" r="2.5" fill="var(--accent-secondary)" />
                  </svg>
                </div>

                <div>
                  <span className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: 'var(--accent-primary)' }}>
                    05 / Entrepreneurial Venture
                  </span>
                  <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: 'var(--text-primary)' }}>
                    {ZETABYT_DATA.name}
                  </h2>
                </div>
              </div>

              <p className="font-display text-xl font-semibold sm:text-2xl" style={{ color: 'var(--text-primary)' }}>
                {ZETABYT_DATA.tagline}
              </p>

              <p className="mt-4 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {ZETABYT_DATA.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton
                  href={ZETABYT_DATA.website}
                  target="_blank"
                  rel="noreferrer"
                  className="gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-semibold"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: 'var(--accent-contrast)',
                  }}
                >
                  <Globe className="h-4 w-4" />
                  <span>Visit zetabyt.in</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>

                <span className="font-mono-tech text-xs" style={{ color: 'var(--text-muted)' }}>
                  https://zetabyt.in
                </span>
              </div>
            </div>

            {/* Right: Services & Solutions Pillars */}
            <div className="lg:col-span-6 space-y-4">
              {ZETABYT_DATA.pillars.map((pillar, i) => (
                <div
                  key={pillar.title}
                  className="theme-surface rounded-2xl border p-5 sm:p-6 transition-transform duration-300 hover:translate-x-1"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono-tech text-xs font-bold"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      <Zap className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
