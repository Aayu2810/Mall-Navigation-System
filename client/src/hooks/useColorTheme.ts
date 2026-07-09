<<<<<<< HEAD
import { useState, useEffect, useCallback } from 'react';

export type ColorTheme = 'teal' | 'blue' | 'purple' | 'pink' | 'red' | 'yellow' | 'white';

export const COLOR_THEMES: Record<ColorTheme, { label: string; hex: string; hsl: string }> = {
  teal:   { label: 'Teal',   hex: '#2dd4bf', hsl: '173 58% 51%' },
  blue:   { label: 'Blue',   hex: '#3b82f6', hsl: '217 91% 60%' },
  purple: { label: 'Purple', hex: '#a855f7', hsl: '271 81% 64%' },
  pink:   { label: 'Pink',   hex: '#ec4899', hsl: '330 81% 60%' },
  red:    { label: 'Red',    hex: '#ef4444', hsl: '  0 84% 60%' },
  yellow: { label: 'Yellow', hex: '#f59e0b', hsl: ' 38 92% 50%' },
  white:  { label: 'White',  hex: '#f1f5f9', hsl: '210 17% 95%' },
};

export function useColorTheme() {
  const [theme, setTheme] = useState<ColorTheme>('teal');

  // useCallback so the function reference is stable for useEffect deps
  const applyTheme = useCallback((t: ColorTheme) => {
    setTheme(t);
    document.documentElement.style.setProperty('--primary', COLOR_THEMES[t].hsl);
    localStorage.setItem('mall-color-theme', t);
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('mall-color-theme') as ColorTheme | null;
      if (saved && COLOR_THEMES[saved]) applyTheme(saved);
    } catch {
      // ignore localStorage errors (e.g. private browsing)
    }
  }, [applyTheme]);

  return { theme, applyTheme };
=======
import { useState, useEffect, useCallback } from 'react';

export type ColorTheme = 'teal' | 'blue' | 'purple' | 'pink' | 'red' | 'yellow' | 'white';

export const COLOR_THEMES: Record<ColorTheme, { label: string; hex: string; hsl: string }> = {
  teal:   { label: 'Teal',   hex: '#2dd4bf', hsl: '173 58% 51%' },
  blue:   { label: 'Blue',   hex: '#3b82f6', hsl: '217 91% 60%' },
  purple: { label: 'Purple', hex: '#a855f7', hsl: '271 81% 64%' },
  pink:   { label: 'Pink',   hex: '#ec4899', hsl: '330 81% 60%' },
  red:    { label: 'Red',    hex: '#ef4444', hsl: '  0 84% 60%' },
  yellow: { label: 'Yellow', hex: '#f59e0b', hsl: ' 38 92% 50%' },
  white:  { label: 'White',  hex: '#f1f5f9', hsl: '210 17% 95%' },
};

export function useColorTheme() {
  const [theme, setTheme] = useState<ColorTheme>('teal');

  // useCallback so the function reference is stable for useEffect deps
  const applyTheme = useCallback((t: ColorTheme) => {
    setTheme(t);
    document.documentElement.style.setProperty('--primary', COLOR_THEMES[t].hsl);
    localStorage.setItem('mall-color-theme', t);
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('mall-color-theme') as ColorTheme | null;
      if (saved && COLOR_THEMES[saved]) applyTheme(saved);
    } catch {
      // ignore localStorage errors (e.g. private browsing)
    }
  }, [applyTheme]);

  return { theme, applyTheme };
>>>>>>> f3d94586ac05c1b78b1091b6cb2575f2c4f57380
}