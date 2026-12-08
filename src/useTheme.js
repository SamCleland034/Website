import { useEffect, useState } from 'react';

function getSystemTheme() {
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

function getStoredTheme() {
  try {
    const saved = localStorage.getItem('theme');
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch {
    return null;
  }
}

export function useTheme() {
  const [stored, setStored] = useState(getStoredTheme);
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);

  const theme = stored ?? systemTheme;

  useEffect(() => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.content = stored ?? 'light dark';
    }
    document.documentElement.setAttribute('data-theme', theme);
  }, [stored, theme]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = e => setSystemTheme(e.matches ? 'dark' : 'light');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const onStorage = e => {
      if (e.key === 'theme') {
        setStored(e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : null);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggleTheme = () => {
    const target = theme === 'dark' ? 'light' : 'dark';
    const nextStored = target !== systemTheme ? target : null;
    setStored(nextStored);
    try {
      if (nextStored) {
        localStorage.setItem('theme', nextStored);
      } else {
        localStorage.removeItem('theme');
      }
    } catch {
      // Ignore storage errors when site data is blocked
    }
  };

  return [theme, toggleTheme];
}
