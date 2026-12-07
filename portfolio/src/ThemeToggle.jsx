import { useEffect, useState } from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';

// The boot script in index.html has already resolved the theme and palette (stored choice,
// else the OS preference / the default palette) and written them to <html> before paint, so
// read them back rather than guessing — guessing here would flip the page on hydration.
const palettes = ['plum', 'fig', 'meadow'];
const readTheme = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
const readPalette = () => (palettes.includes(document.documentElement.dataset.palette) ? document.documentElement.dataset.palette : palettes[0]);
const store = (key, value) => { try { localStorage.setItem(key, value); } catch { /* private mode: honour it for this page only */ } };

function ThemeToggle() {
  const [theme, setTheme] = useState(readTheme);
  const [palette, setPalette] = useState(readPalette);
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.palette = palette;
    // the browser chrome follows whichever page colour the two choices resolve to
    const meta = document.querySelector('meta[name="theme-color"]');
    const page = getComputedStyle(root).getPropertyValue('--pg').trim();
    if (meta && page) meta.content = page;
    store('theme', theme);
    store('palette', palette);
  }, [theme, palette]);
  const themeLabel = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  const next = palettes[(palettes.indexOf(palette) + 1) % palettes.length];
  const paletteLabel = `Colours: ${palette}. Switch to ${next}`;
  return <div className="nav-tools">
    <button type="button" className="theme-toggle palette-toggle" onClick={() => setPalette(next)} aria-label={paletteLabel} title={paletteLabel}><i /></button>
    <button type="button" className="theme-toggle" onClick={() => setTheme((value) => (value === 'dark' ? 'light' : 'dark'))} aria-label={themeLabel} title={themeLabel}>
      {theme === 'dark' ? <FiSun /> : <FiMoon />}
    </button>
  </div>;
}

export default ThemeToggle;
