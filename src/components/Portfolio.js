import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Layers,
  Monitor,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useUI } from '../context/UIContext';
import { CURATED_PROJECTS } from '../data/portfolioData';
import ProjectVisual from './ProjectVisual';
import SpotlightCard from './SpotlightCard';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const { t, language, isRTL } = useLanguage();
  const { openArchitecture, openPreview } = useUI();

  const filters = [
    { key: 'all', label: t.portfolio.filters.all },
    { key: 'fullstack', label: t.portfolio.filters.fullstack },
    { key: 'dashboard', label: t.portfolio.filters.dashboard },
    { key: 'web', label: t.portfolio.filters.web },
    { key: 'ecommerce', label: t.portfolio.filters.ecommerce },
    { key: 'design', label: t.portfolio.filters.design },
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? CURATED_PROJECTS
      : CURATED_PROJECTS.filter((p) => {
          if (activeFilter === 'fullstack') return p.featured;
          return p.category === activeFilter;
        });

  const flagshipList = filteredProjects.filter((p) => p.featured);
  const curatedList = filteredProjects.filter((p) => !p.featured);

  return (
    <section
      id="portfolio"
      dir={isRTL ? 'rtl' : 'ltr'}
      className="pt-24 sm:pt-28 pb-20 w-full max-w-6xl mx-auto px-3 sm:px-6 overflow-x-hidden"
    >
      <div className="max-w-3xl animate-reveal">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E07A38]">
          05 {'//'} {t.portfolio.filters.all}
        </span>
        <h1 className="mt-2 font-display text-2xl sm:text-5xl font-extrabold tracking-tight leading-tight break-words text-[#0E1015] dark:text-[#F4F3EF]">
          {t.portfolio.title}
        </h1>
        <p className="mt-4 text-sm sm:text-lg text-[#525663] dark:text-[#8E929F] leading-relaxed break-words">
          {t.portfolio.description}
        </p>
      </div>

      {/* Horizontally Scrollable Filter Bar on Mobile */}
      <div className="mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar border-y border-black/[0.09] dark:border-white/[0.08] py-3.5 max-w-full">
        {filters.map((filter) => {
          const active = activeFilter === filter.key;
          return (
            <button
              key={filter.key}
              type="button"
              onClick={() => setActiveFilter(filter.key)}
              className={`inline-flex items-center justify-center rounded-xl px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium leading-snug whitespace-nowrap shrink-0 active:scale-[0.98] transition-all ${
                active
                  ? 'bg-[#E07A38] text-[#07080A] font-semibold'
                  : 'border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] text-[#525663] dark:text-[#8E929F] hover:text-[#0E1015] dark:hover:text-[#F4F3EF] hover:border-[#E07A38]/40'
              }`}
            >
              <span>{filter.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tier 1: Two Flagship Case Studies */}
      {flagshipList.length > 0 && (
        <div className="mt-10">
          <div className="mb-5 flex items-center justify-between gap-2">
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0E1015] dark:text-[#F4F3EF]">
              {t.portfolio.flagshipLabel}
            </h2>
            <span className="font-mono text-xs text-[#E07A38] tabular-nums shrink-0">
              0{flagshipList.length}
            </span>
          </div>

          <div className="space-y-6">
            {flagshipList.map((project) => {
              const copy = t.portfolio.projects[project.key];
              const metrics = project.metrics ? project.metrics[language] : [];
              return (
                <SpotlightCard
                  as="article"
                  key={project.id}
                  className="group relative w-full max-w-full rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] overflow-hidden p-4 sm:p-6 lg:p-8 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] hover:border-[#E07A38]/50 transition-colors"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                    {/* Column A: Isolated Visual Preview Container */}
                    <div className="lg:col-span-6 w-full min-w-0">
                      <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-black/[0.09] dark:border-white/[0.08] bg-[#07080A] shrink-0">
                        <ProjectVisual
                          project={project}
                          title={copy.title}
                          isRTL={isRTL}
                        />
                      </div>
                    </div>

                    {/* Column B: Text, Architecture Specs & Actions */}
                    <div className="lg:col-span-6 w-full min-w-0 relative z-10 flex flex-col justify-between space-y-5">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                          <span className="font-semibold text-[#E07A38]">
                            {project.serial} {'//'} {project.code[language]}
                          </span>
                          <span className="rounded-md border border-[#E07A38]/40 bg-[#E07A38]/12 px-2 py-0.5 text-[#E07A38]">
                            {t.common.featured}
                          </span>
                        </div>

                        <h3 className="mt-2.5 font-display text-lg sm:text-2xl font-bold tracking-tight text-[#0E1015] dark:text-[#F4F3EF] break-words">
                          {copy.title}
                        </h3>

                        <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#525663] dark:text-[#8E929F] break-words">
                          {copy.description}
                        </p>

                        {metrics.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {metrics.map((metric) => (
                              <span
                                key={metric}
                                className="inline-flex items-center rounded-lg border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#10B981]"
                              >
                                {metric}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-lg border border-black/[0.09] dark:border-white/[0.08] bg-[#F6F4EE] dark:bg-[#07080A] px-2.5 py-1 font-mono text-[11px] text-[#525663] dark:text-[#8E929F]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-stretch sm:items-center gap-2 w-full border-t border-black/[0.09] dark:border-white/[0.08] pt-4">
                        <button
                          type="button"
                          onClick={() => openArchitecture(project)}
                          className="inline-flex max-w-full items-center justify-center gap-1.5 rounded-xl bg-[#E07A38] hover:bg-[#F08C4B] px-3.5 sm:px-4 py-2 text-xs font-semibold leading-snug text-[#07080A] whitespace-normal break-words text-center active:scale-[0.98] transition-all"
                        >
                          <Layers className="h-3.5 w-3.5 shrink-0" />
                          <span className="min-w-0 break-words">{t.common.inspectArchitecture}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => openPreview(project)}
                          className="inline-flex max-w-full items-center justify-center gap-1.5 rounded-xl border border-black/[0.12] dark:border-white/[0.12] bg-[#F6F4EE] dark:bg-[#14171F] px-3.5 py-2 text-xs font-medium leading-snug text-[#0E1015] dark:text-[#F4F3EF] hover:border-[#E07A38]/60 whitespace-normal break-words text-center active:scale-[0.98] transition-all"
                        >
                          <Monitor className="h-3.5 w-3.5 shrink-0 text-[#E07A38]" />
                          <span className="min-w-0 break-words">{t.common.viewDemo}</span>
                        </button>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex max-w-full items-center justify-center gap-1.5 rounded-xl border border-black/[0.09] dark:border-white/[0.08] px-3.5 py-2 text-xs font-mono leading-snug text-[#525663] dark:text-[#8E929F] hover:text-[#0E1015] dark:hover:text-[#F4F3EF] whitespace-normal break-words text-center transition-colors"
                        >
                          <Code2 className="h-3.5 w-3.5 shrink-0 text-[#E07A38]" />
                          <span className="min-w-0 break-words">GitHub</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      )}

      {/* Tier 2: 12 Curated Works */}
      {curatedList.length > 0 && (
        <div className="mt-14">
          <div className="mb-5 flex items-center justify-between gap-2">
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0E1015] dark:text-[#F4F3EF]">
              {t.portfolio.curatedLabel}
            </h2>
            <span className="font-mono text-xs text-[#525663] dark:text-[#8E929F] tabular-nums shrink-0">
              {String(curatedList.length).padStart(2, '0')}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {curatedList.map((project) => {
              const copy = t.portfolio.projects[project.key];
              return (
                <SpotlightCard
                  as="article"
                  key={project.id}
                  className="group w-full max-w-full overflow-hidden rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] hover:border-[#E07A38]/45 transition-colors"
                >
                  <div>
                    <div className="mb-2.5 flex items-center justify-between font-mono text-[10.5px]">
                      <span className="font-semibold text-[#E07A38]">
                        {project.serial} {'//'} {project.code[language]}
                      </span>
                    </div>

                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-[#07080A]">
                      <ProjectVisual
                        project={project}
                        title={copy.title}
                        isRTL={isRTL}
                      />
                    </div>

                    <h3 className="mt-3.5 font-display text-base sm:text-lg font-bold tracking-tight text-[#0E1015] dark:text-[#F4F3EF] break-words">
                      {copy.title}
                    </h3>

                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#525663] dark:text-[#8E929F] break-words">
                      {copy.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-black/[0.09] dark:border-white/[0.08] bg-[#F6F4EE] dark:bg-[#07080A] px-2 py-0.5 font-mono text-[10px] text-[#525663] dark:text-[#8E929F]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Wrapping-Safe Interactive Controls */}
                  <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2 w-full border-t border-black/[0.09] dark:border-white/[0.08] pt-3">
                    <button
                      type="button"
                      onClick={() => openPreview(project)}
                      className="inline-flex w-full sm:w-auto sm:flex-1 max-w-full items-center justify-center gap-1.5 rounded-xl bg-[#E07A38] hover:bg-[#F08C4B] px-3 py-2 text-[11px] font-semibold leading-snug text-[#07080A] whitespace-normal break-words text-center active:scale-[0.98] transition-all"
                    >
                      <Monitor className="h-3.5 w-3.5 shrink-0" />
                      <span className="min-w-0 break-words">{t.common.viewDemo}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openArchitecture(project)}
                      className="inline-flex w-full sm:w-auto sm:flex-1 max-w-full items-center justify-center gap-1.5 rounded-xl border border-black/[0.1] dark:border-white/[0.1] bg-[#F6F4EE] dark:bg-[#14171F] px-3 py-2 text-[11px] font-medium leading-snug text-[#0E1015] dark:text-[#F4F3EF] hover:border-[#E07A38]/60 whitespace-normal break-words text-center active:scale-[0.98] transition-all"
                    >
                      <Layers className="h-3.5 w-3.5 shrink-0 text-[#E07A38]" />
                      <span className="min-w-0 break-words">{t.common.inspectArchitecture}</span>
                    </button>

                    <div className="flex w-full items-center justify-between gap-2 pt-1 text-[11px] font-mono">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#525663] dark:text-[#8E929F] hover:text-[#E07A38] transition-colors"
                        >
                          <span>{t.common.openLive}</span>
                          <ExternalLink className="h-3 w-3 shrink-0" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#525663] dark:text-[#8E929F] hover:text-[#0E1015] dark:hover:text-[#F4F3EF] transition-colors"
                        >
                          <Code2 className="h-3 w-3 shrink-0 text-[#E07A38]" />
                          <span>{t.common.viewCode}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      )}

      {/* Portfolio CTA */}
      <SpotlightCard className="mt-16 w-full max-w-full overflow-hidden rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 sm:p-8 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="max-w-xl min-w-0">
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0E1015] dark:text-[#F4F3EF] break-words">
              {t.portfolio.cta.title}
            </h2>
            <p className="mt-2 text-sm text-[#525663] dark:text-[#8E929F] break-words">
              {t.portfolio.cta.description}
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex w-full md:w-auto max-w-full items-center justify-center gap-2 rounded-xl bg-[#E07A38] hover:bg-[#F08C4B] px-6 py-3 text-sm font-semibold leading-snug text-[#07080A] whitespace-normal break-words text-center active:scale-[0.98] transition-all"
          >
            <span className="min-w-0 break-words">{t.portfolio.cta.button}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </SpotlightCard>
    </section>
  );
};

export default Portfolio;
