import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Code2,
  Compass,
  Filter,
  Layers,
  Monitor,
  Palette,
  Server,
  ShieldCheck,
  Terminal,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useUI } from '../context/UIContext';
import { CURATED_PROJECTS, TECH_FILTER_TAGS } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

const Skills = () => {
  const { t, language, isRTL } = useLanguage();
  const { openArchitecture, openPreview } = useUI();
  const [selectedTech, setSelectedTech] = useState(null);

  const domains = [
    { ...t.skills.domains.frontend, icon: Code2 },
    { ...t.skills.domains.backend, icon: Server },
    { ...t.skills.domains.design, icon: Palette },
    { ...t.skills.domains.reliability, icon: ShieldCheck },
  ];

  const principles = [
    { index: '01', icon: Compass, ...t.skills.principles.growth },
    { index: '02', icon: Layers, ...t.skills.principles.craft },
    { index: '03', icon: Terminal, ...t.skills.principles.ownership },
  ];

  const matchingProjects = useMemo(() => {
    if (!selectedTech) return [];
    const rule = TECH_FILTER_TAGS.find((r) => r.label === selectedTech);
    const needles = rule ? rule.match : [selectedTech];
    return CURATED_PROJECTS.filter((project) =>
      project.tags.some((tag) =>
        needles.some((needle) => tag.toLowerCase().includes(needle.toLowerCase()))
      )
    );
  }, [selectedTech]);

  return (
    <section
      id="skills"
      dir={isRTL ? 'rtl' : 'ltr'}
      className="pt-24 sm:pt-28 pb-20 w-full max-w-6xl mx-auto px-3 sm:px-6 overflow-x-hidden"
    >
      <div className="max-w-3xl animate-reveal">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E07A38]">
          03 {'//'} {t.nav.skills}
        </span>
        <h1 className="mt-2 font-display text-2xl sm:text-5xl font-extrabold tracking-tight leading-tight break-words text-[#0E1015] dark:text-[#F4F3EF]">
          {t.skills.title}
        </h1>
        <p className="mt-4 text-sm sm:text-lg text-[#525663] dark:text-[#8E929F] leading-relaxed break-words">
          {t.skills.description}
        </p>
      </div>

      {/* Interactive Technology Filter Strip */}
      <div className="mt-8 w-full max-w-full overflow-hidden rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 sm:p-6 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#E07A38]">
            <Filter className="h-3.5 w-3.5 shrink-0" />
            <span>{t.skills.filterLabel}</span>
          </div>
          {selectedTech && (
            <button
              type="button"
              onClick={() => setSelectedTech(null)}
              className="inline-flex max-w-full items-center justify-center gap-1 font-mono text-xs leading-snug text-[#525663] dark:text-[#8E929F] hover:text-[#E07A38] whitespace-normal break-words text-center"
            >
              <X className="h-3.5 w-3.5 shrink-0" />
              <span className="min-w-0 break-words">{t.skills.filterAll}</span>
            </button>
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-2 max-w-full">
          {TECH_FILTER_TAGS.map((item) => {
            const active = selectedTech === item.label;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => setSelectedTech(active ? null : item.label)}
                className={`inline-flex max-w-full items-center justify-center rounded-xl px-3 py-1.5 font-mono text-xs leading-snug text-center whitespace-normal break-words active:scale-[0.98] transition-all ${
                  active
                    ? 'bg-[#E07A38] text-[#07080A] font-semibold'
                    : 'border border-black/[0.09] dark:border-white/[0.08] bg-[#F6F4EE] dark:bg-[#07080A] text-[#0E1015] dark:text-[#F4F3EF] hover:border-[#E07A38]/55'
                }`}
              >
                <span className="min-w-0 break-words">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Matching Systems Drawer */}
        {selectedTech && (
          <div className="mt-5 border-t border-black/[0.08] dark:border-white/[0.08] pt-4 animate-reveal">
            <div className="mb-3 flex items-center justify-between gap-2 font-mono text-xs text-[#525663] dark:text-[#8E929F]">
              <span className="break-words">
                {t.skills.matchingProjectsLabel}{' '}
                <strong className="text-[#E07A38]">{selectedTech}</strong>
              </span>
              <span className="tabular-nums text-[#10B981] shrink-0">
                {String(matchingProjects.length).padStart(2, '0')}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {matchingProjects.map((project) => {
                const copy = t.portfolio.projects[project.key];
                return (
                  <div
                    key={project.id}
                    className="flex w-full max-w-full overflow-hidden flex-col justify-between rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-[#F6F4EE] dark:bg-[#14171F] p-3.5"
                  >
                    <div>
                      <div className="font-mono text-[10px] text-[#E07A38]">
                        {project.serial} {'//'} {project.code[language]}
                      </div>
                      <div className="mt-1 font-display text-sm font-bold text-[#0E1015] dark:text-[#F4F3EF] break-words">
                        {copy.title}
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2 pt-2 border-t border-black/[0.06] dark:border-white/[0.06]">
                      <button
                        type="button"
                        onClick={() => openArchitecture(project)}
                        className="inline-flex max-w-full items-center justify-center gap-1 rounded-lg bg-[#E07A38]/15 px-2.5 py-1 font-mono text-[10px] font-medium leading-snug text-[#E07A38] hover:bg-[#E07A38] hover:text-[#07080A] whitespace-normal break-words text-center transition-colors"
                      >
                        <Layers className="h-3 w-3 shrink-0" />
                        <span className="min-w-0 break-words">{t.common.inspectArchitecture}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openPreview(project)}
                        className="inline-flex max-w-full items-center justify-center gap-1 rounded-lg border border-black/[0.09] dark:border-white/[0.08] px-2.5 py-1 font-mono text-[10px] leading-snug text-[#525663] dark:text-[#8E929F] hover:text-[#0E1015] dark:hover:text-[#F4F3EF] whitespace-normal break-words text-center"
                      >
                        <Monitor className="h-3 w-3 shrink-0" />
                        <span className="min-w-0 break-words">{t.common.viewDemo}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 4-Domain Engineering Bento Matrix (Zero Percentage Bars) */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
        {domains.map((domain) => {
          const Icon = domain.icon;
          return (
            <SpotlightCard
              as="article"
              key={domain.index}
              className="w-full max-w-full overflow-hidden rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 sm:p-6 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] hover:border-[#E07A38]/45 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-black/[0.07] dark:border-white/[0.08] pb-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E07A38]/35 bg-[#E07A38]/12 text-[#E07A38]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h2 className="font-display text-base sm:text-xl font-bold tracking-tight text-[#0E1015] dark:text-[#F4F3EF] break-words min-w-0">
                      {domain.title}
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-[#E07A38] tabular-nums shrink-0">
                    {domain.index}
                  </span>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {domain.items.map((item) => (
                    <li
                      key={item}
                      className="max-w-full break-words rounded-lg border border-black/[0.09] dark:border-white/[0.08] bg-[#F6F4EE] dark:bg-[#07080A] px-3 py-1.5 font-mono text-xs text-[#0E1015] dark:text-[#F4F3EF]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          );
        })}
      </div>

      {/* Engineering Principles */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {principles.map((item) => {
          const Icon = item.icon;
          return (
            <SpotlightCard
              key={item.index}
              className="w-full max-w-full overflow-hidden rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 sm:p-6 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Icon className="h-4 w-4 text-[#E07A38]" />
                  <span className="font-mono text-xs text-[#525663] dark:text-[#8E929F]">
                    {item.index}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-[#0E1015] dark:text-[#F4F3EF] break-words">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#525663] dark:text-[#8E929F] break-words">
                  {item.description}
                </p>
              </div>
            </SpotlightCard>
          );
        })}
      </div>

      {/* CTA */}
      <SpotlightCard className="mt-10 w-full max-w-full overflow-hidden rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 sm:p-8 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm sm:text-base font-medium text-[#0E1015] dark:text-[#F4F3EF] break-words">
            {t.skills.cta.text}
          </p>
          <Link
            to="/contact"
            className="inline-flex w-full sm:w-auto max-w-full items-center justify-center gap-2 rounded-xl bg-[#E07A38] hover:bg-[#F08C4B] px-6 py-3 text-sm font-semibold leading-snug text-[#07080A] whitespace-normal break-words text-center active:scale-[0.98] transition-all"
          >
            <span className="min-w-0 break-words">{t.skills.cta.button}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </SpotlightCard>
    </section>
  );
};

export default Skills;
