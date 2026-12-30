import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext(null);

function getSystemScheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredOverride() {
  try {
    const val = localStorage.getItem('color-scheme');
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

export function ThemeProvider({ children }) {
  const [override, setOverride] = useState(() => getStoredOverride());
  const [systemTheme, setSystemTheme] = useState(() => getSystemScheme());

  const resolvedTheme = override ?? systemTheme;

  const applyMetaAndRoot = useCallback((nextOverride, nextSystem) => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute('content', nextOverride ?? 'light dark');
    }
    const active = nextOverride ?? nextSystem;
    document.documentElement.setAttribute('data-theme', active);
  }, []);

  useEffect(() => {
    applyMetaAndRoot(override, systemTheme);
  }, [override, systemTheme, applyMetaAndRoot]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = (e) => {
      setSystemTheme(e.matches ? 'dark' : 'light');
    };
    mq.addEventListener('change', handleMediaChange);

    const handleStorage = (e) => {
      if (e.key === 'color-scheme') {
        const val = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : null;
        setOverride(val);
      }
    };
    window.addEventListener('storage', handleStorage);

    return () => {
      mq.removeEventListener('change', handleMediaChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const currentSystem = getSystemScheme();
    const target = resolvedTheme === 'dark' ? 'light' : 'dark';

    try {
      if (target === currentSystem) {
        localStorage.removeItem('color-scheme');
        setOverride(null);
      } else {
        localStorage.setItem('color-scheme', target);
        setOverride(target);
      }
    } catch {
      setOverride(target === currentSystem ? null : target);
    }
  }, [resolvedTheme]);

  return (
    <ThemeContext.Provider value={{ theme: resolvedTheme, isOverride: override !== null, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
