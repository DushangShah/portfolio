import { useEffect, useState } from 'react';
import type { Theme } from '../types';

const STORAGE_KEY = 'theme';

export function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'light-mode' ? 'light-mode' : 'dark-mode';
  });

  // Keep <body> class in sync, same as the original body.classList logic
  useEffect(() => {
    document.body.classList.remove('dark-mode', 'light-mode');
    document.body.classList.add(theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark-mode' ? 'light-mode' : 'dark-mode'));
  };

  return [theme, toggleTheme];
}
