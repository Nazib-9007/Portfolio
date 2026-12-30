import { useEffect, useState } from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';

const saved = () => {
  try { return localStorage.getItem('theme') }
  catch { return null }
};

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => saved() || 'dark');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme) } catch {/* storage blocked */ }
  }, [theme]);
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button className="theme"
      aria-label={`Switch to ${next} theme`}
      onClick={() => setTheme(next)}>{theme === 'dark' ?
        <FiSun /> : <FiMoon />}
    </button>
  );
}
