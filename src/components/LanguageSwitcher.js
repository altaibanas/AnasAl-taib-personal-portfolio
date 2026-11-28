import React from 'react';
import { Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const LanguageSwitcher = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={language === 'en' ? 'Switch to Arabic' : 'Switch to English'}
      title={language === 'en' ? 'التبديل إلى العربية' : 'Switch to English'}
      className="inline-flex items-center gap-1.5 rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-white/70 dark:bg-[#14171F] px-2.5 py-1.5 text-xs font-mono font-medium text-[#0E1015] dark:text-[#F4F3EF] hover:border-[#E07A38]/60 hover:text-[#E07A38] active:scale-[0.98] transition-all whitespace-nowrap"
    >
      <Languages className="h-3.5 w-3.5 text-[#E07A38]" strokeWidth={1.75} />
      <span>{language === 'en' ? 'AR' : 'EN'}</span>
    </button>
  );
};

export default LanguageSwitcher;
