import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

interface LanguageSwitcherProps {
  compact?: boolean;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ compact = false }) => {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className="inline-flex items-center rounded-full border border-[#C6A15B]/45 bg-[#1D0F0C]/75 p-0.5 backdrop-blur-sm"
    >
      {!compact && (
        <Globe className="ml-2 mr-1 h-3.5 w-3.5 text-[#C6A15B] hidden sm:block" aria-hidden="true" />
      )}
      <button
        type="button"
        onClick={() => setLang('kn')}
        aria-pressed={lang === 'kn'}
        className={`px-2 sm:px-3 py-1 rounded-full text-[11px] sm:text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap ${
          lang === 'kn'
            ? 'bg-[#C6A15B] text-[#281713]'
            : 'text-[#F5EFDF]/85 hover:text-[#FCFAF5]'
        }`}
      >
        ಕನ್ನಡ
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`px-2 sm:px-3 py-1 rounded-full text-[11px] sm:text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap ${
          lang === 'en'
            ? 'bg-[#C6A15B] text-[#281713]'
            : 'text-[#F5EFDF]/85 hover:text-[#FCFAF5]'
        }`}
      >
        English
      </button>
    </div>
  );
};
