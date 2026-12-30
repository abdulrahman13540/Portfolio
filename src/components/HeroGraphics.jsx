import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function HeroGraphics() {
  const { theme } = useTheme();
  const containerRef = useRef(null);
  const layer1Ref = useRef(null);
  const layer2Ref = useRef(null);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      if (layer1Ref.current) {
        layer1Ref.current.style.transform = `translate3d(${nx * 18}px, ${ny * 18}px, 0)`;
      }
      if (layer2Ref.current) {
        layer2Ref.current.style.transform = `translate3d(${nx * -24}px, ${ny * -24}px, 0)`;
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  const primaryStroke = theme === 'dark' ? '#22D3EE' : '#1D4ED8';
  const secondaryStroke = theme === 'dark' ? '#8B5CF6' : '#0284C7';
  const neutralStroke = theme === 'dark' ? 'rgba(244,247,251,0.16)' : 'rgba(20,22,25,0.14)';

  return (
    <div ref={containerRef} className="relative h-full w-full select-none pointer-events-none">
      {/* Outer Orbital & Architectural SVG */}
      <div ref={layer1Ref} className="transition-transform duration-300 ease-out">
        <svg
          viewBox="0 0 520 520"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="heroPrismGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={primaryStroke} stopOpacity="0.9" />
              <stop offset="100%" stopColor={secondaryStroke} stopOpacity="0.55" />
            </linearGradient>
            <radialGradient id="heroNodeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={primaryStroke} stopOpacity="0.35" />
              <stop offset="100%" stopColor={primaryStroke} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle ambient radial aura */}
          <circle cx="260" cy="260" r="210" fill="url(#heroNodeGlow)" />

          {/* Concentric dashed technical rings */}
          <circle
            cx="260"
            cy="260"
            r="220"
            stroke={neutralStroke}
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <circle
            cx="260"
            cy="260"
            r="168"
            stroke={primaryStroke}
            strokeOpacity="0.35"
            strokeWidth="1.25"
            strokeDasharray="10 10"
            className="animate-dash-flow"
          />

          {/* Isometric 3D-inspired Wireframe Cube / Polyhedron */}
          <g className="animate-float-slow" style={{ transformOrigin: '260px 260px' }}>
            <polygon
              points="260,92 396,170 396,330 260,408 124,330 124,170"
              stroke="url(#heroPrismGrad)"
              strokeWidth="1.5"
              fill={theme === 'dark' ? 'rgba(34,211,238,0.03)' : 'rgba(29,78,216,0.03)'}
            />
            <polyline
              points="124,170 260,248 396,170"
              stroke={primaryStroke}
              strokeOpacity="0.6"
              strokeWidth="1.25"
            />
            <line
              x1="260"
              y1="248"
              x2="260"
              y2="408"
              stroke={primaryStroke}
              strokeOpacity="0.6"
              strokeWidth="1.25"
            />
            {/* Inner rotated diamond */}
            <polygon
              points="260,148 346,250 260,352 174,250"
              stroke={secondaryStroke}
              strokeOpacity="0.7"
              strokeWidth="1.25"
              strokeDasharray="5 5"
            />
          </g>

          {/* Interconnected Node Constellation */}
          <g className="animate-float-reverse" style={{ transformOrigin: '260px 260px' }}>
            <line x1="88" y1="130" x2="174" y2="250" stroke={neutralStroke} strokeWidth="1" />
            <line x1="432" y1="145" x2="346" y2="250" stroke={neutralStroke} strokeWidth="1" />
            <line x1="110" y1="395" x2="260" y2="352" stroke={neutralStroke} strokeWidth="1" />

            <circle cx="88" cy="130" r="5" fill={primaryStroke} />
            <circle cx="88" cy="130" r="12" stroke={primaryStroke} strokeOpacity="0.3" strokeWidth="1" />

            <circle cx="432" cy="145" r="5" fill={secondaryStroke} />
            <circle cx="432" cy="145" r="14" stroke={secondaryStroke} strokeOpacity="0.3" strokeWidth="1" />

            <circle cx="110" cy="395" r="4" fill={primaryStroke} />
            <circle cx="396" cy="330" r="4.5" fill={secondaryStroke} />
          </g>

          {/* Crosshair & Coordinate Ticks */}
          <g stroke={neutralStroke} strokeWidth="1">
            <line x1="260" y1="18" x2="260" y2="42" />
            <line x1="260" y1="478" x2="260" y2="502" />
            <line x1="18" y1="260" x2="42" y2="260" />
            <line x1="478" y1="260" x2="502" y2="260" />
          </g>
        </svg>
      </div>

      {/* Floating Geometric Badge Layer */}
      <div
        ref={layer2Ref}
        className="absolute inset-0 flex items-center justify-center transition-transform duration-300 ease-out"
      >
        <div
          className="theme-surface pointer-events-auto absolute -bottom-2 left-4 sm:left-6 rounded-2xl border px-4 py-3 backdrop-blur-md"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="flex items-center gap-3">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            />
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                Venture &amp; Craft
              </p>
              <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                Founder @ Zetabyt
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
