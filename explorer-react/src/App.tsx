// src/App.tsx
import { useState, useEffect, type JSX } from 'react';
import { Link } from 'react-router-dom';
import { AppRoutes } from './routes/AppRoutes';

export default function App(): JSX.Element {
  const [isDark, setIsDark] = useState<boolean>(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const toggleDarkMode = (): void => {
    setIsDark((prev) => !prev);
  };

  const navigationBar = (
    <nav className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6 text-xs font-medium text-slate-600 dark:text-slate-400">
      <Link
        to="/"
        className="text-slate-900 dark:text-white font-bold border-b-2 border-slate-900 dark:border-white pb-0.5"
      >
        Home
      </Link>
      <Link to="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">
        Explore Plans
      </Link>
      <Link to="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">
        About
      </Link>

      <button
        type="button"
        onClick={toggleDarkMode}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 shadow-sm border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all cursor-pointer select-none"
        aria-label="Cambiar tema"
      >
        {isDark ? '☀️ Light' : '🌙 Dark'}
      </button>
    </nav>
  );

  return <AppRoutes navigationBar={navigationBar} />;
}