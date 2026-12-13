'use client';

import {
  PROFILE,
  UI_COPY,
  type Locale,
  type Theme,
} from '@/content/portfolio';
import { MoonIcon, SunIcon } from './icons';

interface SiteHeaderProps {
  lang: Locale;
  theme: Theme;
  onSelectLang: (lang: Locale) => void;
  onToggleTheme: () => void;
}

export function SiteHeader({
  lang,
  theme,
  onSelectLang,
  onToggleTheme,
}: SiteHeaderProps) {
  const copy = UI_COPY[lang];
  const themeActionLabel =
    theme === 'dark' ? copy.themeToLight : copy.themeToDark;

  return (
    <header className="site-header">
      <div className="portfolio-container header-inner">
        <a href="#" className="brand" aria-label={PROFILE.name}>
          {PROFILE.name}
        </a>

        <div className="header-controls">
          <div
            className="lang-switch"
            role="group"
            aria-label={copy.langGroupLabel}
          >
            <button
              type="button"
              className="lang-btn"
              aria-pressed={lang === 'pt'}
              onClick={() => onSelectLang('pt')}
            >
              PT
            </button>
            <button
              type="button"
              className="lang-btn"
              aria-pressed={lang === 'en'}
              onClick={() => onSelectLang('en')}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={themeActionLabel}
            title={themeActionLabel}
          >
            <SunIcon className="theme-icon-sun" />
            <MoonIcon className="theme-icon-moon" />
          </button>
        </div>
      </div>
    </header>
  );
}
