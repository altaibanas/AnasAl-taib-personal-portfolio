import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Copy,
  Download,
  Globe,
  Layers,
  MessageSquare,
  Monitor,
  Navigation,
  Search,
  SunMoon,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useUI } from '../context/UIContext';
import { CURATED_PROJECTS } from '../data/portfolioData';

const CommandPalette = () => {
  const {
    commandOpen,
    setCommandOpen,
    toggleTheme,
    openArchitecture,
    openPreview,
    copyToClipboard,
  } = useUI();
  const { t, language, toggleLanguage, isRTL } = useLanguage();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (commandOpen) {
      setQuery('');
      setActiveIndex(0);
    }
  }, [commandOpen]);

  const commands = useMemo(() => {
    const navCommands = [
      {
        id: 'nav-home',
        group: t.commandPalette.navGroup,
        label: `01. ${t.nav.home}`,
        keywords: 'home hero start الرئيسية',
        icon: Navigation,
        action: () => navigate('/'),
      },
      {
        id: 'nav-about',
        group: t.commandPalette.navGroup,
        label: `02. ${t.nav.about}`,
        keywords: 'about dossier cv resume من أنا',
        icon: Navigation,
        action: () => navigate('/about'),
      },
      {
        id: 'nav-skills',
        group: t.commandPalette.navGroup,
        label: `03. ${t.nav.skills}`,
        keywords: 'skills stack matrix architecture المعمارية المهارات',
        icon: Navigation,
        action: () => navigate('/skills'),
      },
      {
        id: 'nav-services',
        group: t.commandPalette.navGroup,
        label: `04. ${t.nav.services}`,
        keywords: 'services engineering fullstack الخدمات',
        icon: Navigation,
        action: () => navigate('/services'),
      },
      {
        id: 'nav-portfolio',
        group: t.commandPalette.navGroup,
        label: `05. ${t.nav.portfolio}`,
        keywords: 'portfolio projects works المشاريع الأعمال',
        icon: Navigation,
        action: () => navigate('/portfolio'),
      },
      {
        id: 'nav-contact',
        group: t.commandPalette.navGroup,
        label: `06. ${t.nav.contact}`,
        keywords: 'contact configurator quote hire تواصل مشروع',
        icon: Navigation,
        action: () => navigate('/contact'),
      },
    ];

    const projectCommands = CURATED_PROJECTS.map((project) => {
      const copy = t.portfolio.projects[project.key];
      return {
        id: `project-${project.id}`,
        group: project.featured
          ? t.commandPalette.flagshipsGroup
          : t.commandPalette.projectsGroup,
        label: `${project.serial} // ${copy.title}`,
        keywords: `${copy.title} ${project.tags.join(' ')} ${project.category}`,
        icon: project.featured ? Layers : Monitor,
        action: () =>
          project.featured ? openArchitecture(project) : openPreview(project),
      };
    });

    const actionCommands = [
      {
        id: 'action-lang',
        group: t.commandPalette.actionsGroup,
        label: t.commandPalette.toggleLang,
        keywords: 'language arabic english ar en لغة عربي إنجليزي',
        icon: Globe,
        action: () => toggleLanguage(),
      },
      {
        id: 'action-theme',
        group: t.commandPalette.actionsGroup,
        label: t.commandPalette.toggleTheme,
        keywords: 'theme dark light obsidian mode مظهر داكن فاتح',
        icon: SunMoon,
        action: () => toggleTheme(),
      },
      {
        id: 'action-copy-email',
        group: t.commandPalette.actionsGroup,
        label: t.commandPalette.copyEmail,
        keywords: 'copy email anasaltaib96 gmail نسخ بريد',
        icon: Copy,
        action: () =>
          copyToClipboard(
            'anasaltaib96@gmail.com',
            `${t.common.copied}: anasaltaib96@gmail.com`
          ),
      },
      {
        id: 'action-cv',
        group: t.commandPalette.actionsGroup,
        label: t.commandPalette.downloadCV,
        keywords: 'cv resume pdf download سيرة ذاتية',
        icon: Download,
        action: () => {
          const link = document.createElement('a');
          link.href = `${process.env.PUBLIC_URL}/AnasAl-taibCV.pdf`;
          link.download = 'AnasAl-taibCV.pdf';
          link.click();
        },
      },
      {
        id: 'action-whatsapp',
        group: t.commandPalette.actionsGroup,
        label: t.commandPalette.whatsapp,
        keywords: 'whatsapp phone chat 967 772692608 واتساب',
        icon: MessageSquare,
        action: () =>
          window.open('https://wa.me/967772692608', '_blank', 'noopener,noreferrer'),
      },
    ];

    return [...projectCommands.slice(0, 2), ...navCommands, ...actionCommands, ...projectCommands.slice(2)];
  }, [
    t,
    navigate,
    openArchitecture,
    openPreview,
    toggleLanguage,
    toggleTheme,
    copyToClipboard,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.keywords.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!commandOpen) return null;

  const executeItem = (item) => {
    if (!item) return;
    setCommandOpen(false);
    item.action();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      executeItem(filtered[activeIndex]);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={() => setCommandOpen(false)}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-20 sm:pt-24 backdrop-blur-sm"
    >
      <div
        dir={isRTL ? 'rtl' : 'ltr'}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-black/[0.12] dark:border-white/[0.12] bg-[#F6F4EE] dark:bg-[#0E1015] shadow-2xl animate-reveal"
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-black/[0.09] dark:border-white/[0.08] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[#E07A38]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.commandPalette.placeholder}
            className="w-full bg-transparent text-base sm:text-sm text-[#0E1015] dark:text-[#F4F3EF] placeholder:text-[#525663] dark:placeholder:text-[#8E929F] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setCommandOpen(false)}
            aria-label={t.common.close}
            className="rounded-lg border border-black/[0.09] dark:border-white/[0.08] p-1 text-[#525663] dark:text-[#8E929F] hover:text-[#0E1015] dark:hover:text-[#F4F3EF]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[55dvh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-xs text-[#525663] dark:text-[#8E929F]">
              {t.common.noResults}
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => executeItem(item)}
                  className={`flex w-full max-w-full overflow-hidden items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-start leading-snug transition-colors ${
                    active
                      ? 'bg-[#E07A38]/15 text-[#0E1015] dark:text-[#F4F3EF]'
                      : 'text-[#525663] dark:text-[#8E929F] hover:bg-black/[0.04] dark:hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? 'text-[#E07A38]' : 'opacity-70'
                      }`}
                    />
                    <span className="truncate min-w-0 text-xs sm:text-sm font-medium">
                      {item.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-wider opacity-70">
                      {item.group}
                    </span>
                    <ArrowRight
                      className={`h-3.5 w-3.5 ${
                        active ? 'text-[#E07A38]' : 'opacity-40'
                      }`}
                    />
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Hint */}
        <div className="flex items-center justify-between border-t border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0]/60 dark:bg-[#07080A]/80 px-4 py-2 font-mono text-[10px] text-[#525663] dark:text-[#8E929F]">
          <span>{t.commandPalette.hint}</span>
          <span>{language.toUpperCase()}</span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
