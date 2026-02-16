import { useState } from 'react';

const themes = [
  { id: '', label: 'Ocean Blue', color: '#0071e3' },
  { id: 'forest', label: 'Forest Green', color: '#16a34a' },
  { id: 'purple', label: 'Royal Purple', color: '#9333ea' },
  { id: 'sunset', label: 'Sunset Orange', color: '#ea580c' },
];

export default function ThemeSwitcher() {
  const [active, setActive] = useState('');

  function switchTheme(themeId: string) {
    setActive(themeId);
    if (themeId) {
      document.documentElement.setAttribute('data-theme', themeId);
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {themes.map((theme) => (
        <button
          key={theme.id}
          onClick={() => switchTheme(theme.id)}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            active === theme.id
              ? 'bg-neutral-900 text-white shadow-md'
              : 'bg-white border border-neutral-200 text-neutral-700 hover:border-neutral-300'
          }`}
        >
          <span
            className="w-4 h-4 rounded-full border border-black/10"
            style={{ backgroundColor: theme.color }}
          />
          {theme.label}
        </button>
      ))}
    </div>
  );
}
