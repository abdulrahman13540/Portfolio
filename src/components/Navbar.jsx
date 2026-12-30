import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Zetabyt', href: '#zetabyt' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 28);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div
            className="theme-surface relative flex items-center justify-between rounded-2xl border px-4 py-2.5 sm:px-6 backdrop-blur-md"
            style={{
              backgroundColor: scrolled ? 'var(--bg-elevated)' : 'transparent',
              borderColor: scrolled ? 'var(--border-subtle)' : 'transparent',
              boxShadow: scrolled ? 'var(--shadow-card)' : 'none',
            }}
          >
            {/* Brand Mark */}
            <a
              href="#top"
              onClick={(e) => handleNavClick(e, '#top')}
              className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 rounded-lg"
              style={{ '--tw-ring-color': 'var(--accent-primary)' }}
            >
              <span
                className="flex h-9 w-9 items-center justify-center rounded-xl border font-display text-sm font-bold tracking-tight transition-transform duration-300 group-hover:scale-105"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--accent-primary)',
                }}
              >
                AR
              </span>
              <span className="hidden sm:flex flex-col leading-none">
                <span className="font-display text-sm font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                  Abdul Rahman M
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-widest mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  CSE • Full-Stack
                </span>
              </span>
            </a>

            {/* Desktop Links */}
            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 hover:opacity-100"
                  style={{ color: 'var(--text-secondary)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Actions: Theme Toggle + Mobile Menu */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                className="theme-surface relative flex h-10 items-center gap-2 rounded-xl border px-3 text-xs font-medium cursor-pointer focus:outline-none focus-visible:ring-2"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <span className="relative flex h-5 w-5 items-center justify-center overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    {theme === 'dark' ? (
                      <motion.span
                        key="moon"
                        initial={{ y: 12, opacity: 0, rotate: -45 }}
                        animate={{ y: 0, opacity: 1, rotate: 0 }}
                        exit={{ y: -12, opacity: 0, rotate: 45 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="flex items-center justify-center"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        <Moon className="h-4 w-4" />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="sun"
                        initial={{ y: 12, opacity: 0, rotate: -45 }}
                        animate={{ y: 0, opacity: 1, rotate: 0 }}
                        exit={{ y: -12, opacity: 0, rotate: 45 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="flex items-center justify-center"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        <Sun className="h-4 w-4" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
                <span className="hidden sm:inline font-mono-tech text-[11px] uppercase tracking-wider">
                  {theme === 'dark' ? 'Dark' : 'Light'}
                </span>
              </button>

              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="hidden lg:inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition-transform duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--accent-contrast)',
                }}
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                className="flex md:hidden h-10 w-10 items-center justify-center rounded-xl border"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>

            {/* Scroll Progress Hairline */}
            {scrolled && (
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-4 right-4 h-[2px] overflow-hidden rounded-full"
                style={{ backgroundColor: 'var(--border-subtle)' }}
              >
                <div
                  className="h-full origin-left transition-transform duration-75"
                  style={{
                    transform: `scaleX(${progress})`,
                    backgroundColor: 'var(--accent-primary)',
                  }}
                />
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden backdrop-blur-lg"
            style={{ backgroundColor: 'var(--bg-elevated)' }}
          >
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full flex-col justify-center px-8 pt-16"
            >
              <div className="space-y-2">
                {NAV_LINKS.map((item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="flex items-baseline justify-between border-b py-4 font-display text-2xl font-bold"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono-tech text-xs" style={{ color: 'var(--accent-primary)' }}>
                      0{idx + 1}
                    </span>
                  </a>
                ))}
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
