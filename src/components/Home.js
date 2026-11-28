import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Code2,
  Layers,
  MessageSquare,
  Monitor,
  Plus,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useUI } from '../context/UIContext';
import { CURATED_PROJECTS } from '../data/portfolioData';
import ProjectVisual from './ProjectVisual';
import SpotlightCard from './SpotlightCard';

const formatSanaaTime = () => {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Aden',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const sanaa = new Date(utcMs + 3 * 3600000);
    return sanaa.toTimeString().slice(0, 8);
  }
};

const Home = () => {
  const { t, language, isRTL } = useLanguage();
  const { openArchitecture, openPreview } = useUI();
  const [liveTime, setLiveTime] = useState(formatSanaaTime);

  useEffect(() => {
    const interval = setInterval(() => setLiveTime(formatSanaaTime()), 1000);
    return () => clearInterval(interval);
  }, []);

  const stackBadges = [
    'React 19',
    'TypeScript',
    'Node.js 22',
    'PostgreSQL 18',
    'Redis / BullMQ',
    'Tailwind CSS',
  ];

  const metrics = [
    { value: t.home.metrics.experienceValue, label: t.home.metrics.experienceLabel },
    { value: t.home.metrics.concurrencyValue, label: t.home.metrics.concurrencyLabel },
    { value: t.home.metrics.systemsValue, label: t.home.metrics.systemsLabel },
    { value: t.home.metrics.latencyValue, label: t.home.metrics.latencyLabel },
  ];

  const flagships = CURATED_PROJECTS.filter((project) => project.featured);

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} className="w-full max-w-full overflow-x-hidden">
      {/* Section A: Architectural Telemetry Hero */}
      <section className="pt-24 pb-12 max-w-6xl mx-auto px-3 sm:px-6 min-h-[calc(100dvh-2rem)] flex flex-col justify-center">
        {/* Live Telemetry Bar */}
        <div className="mb-5 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0]/70 dark:bg-[#0E1015]/80 px-3 sm:px-3.5 py-2 font-mono text-[10px] sm:text-xs tracking-wider text-[#525663] dark:text-[#8E929F] break-words max-w-full">
          <span className="inline-flex items-center gap-1.5 text-[#10B981] break-words">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981] animate-pulse" />
            <span>{t.home.telemetryLocation}</span>
          </span>
          <span className="opacity-40">{'//'}</span>
          <span className="tabular-nums text-[#0E1015] dark:text-[#F4F3EF]">
            {t.home.telemetryTimeLabel}: {liveTime} UTC+3
          </span>
          <span className="hidden md:inline opacity-40">{'//'}</span>
          <span className="hidden md:inline text-[#E07A38]">
            {t.home.telemetryRole}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Executive Copy & Metrics */}
          <div className="lg:col-span-7 min-w-0 animate-reveal">
            <h1 className="font-display text-2xl sm:text-4xl md:text-5xl lg:text-[3.3rem] font-extrabold tracking-tight leading-tight break-words text-[#0E1015] dark:text-[#F4F3EF]">
              {t.home.headlinePrefix}{' '}
              <span className="text-[#E07A38]">{t.home.headlineAccent}</span>{' '}
              {t.home.headlineSuffix}
            </h1>

            <p className="mt-4 sm:mt-5 text-sm sm:text-lg leading-relaxed text-[#525663] dark:text-[#8E929F] max-w-2xl break-words">
              {t.home.subtext}
            </p>

            {/* Dual High-Conversion CTAs */}
            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E07A38] hover:bg-[#F08C4B] px-5 sm:px-6 py-3 text-sm font-semibold leading-snug text-[#07080A] w-full sm:w-auto max-w-full whitespace-normal break-words text-center active:scale-[0.98] transition-all"
              >
                <span className="min-w-0 break-words">{t.common.exploreWorks}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </Link>

              <a
                href="https://wa.me/967772692608"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-black/[0.12] dark:border-white/[0.12] bg-[#ECE9E0] dark:bg-[#0E1015] px-5 sm:px-6 py-3 text-sm font-medium leading-snug text-[#0E1015] dark:text-[#F4F3EF] hover:border-[#E07A38]/60 hover:bg-black/[0.03] dark:hover:bg-[#14171F] w-full sm:w-auto max-w-full whitespace-normal break-words text-center active:scale-[0.98] transition-all"
              >
                <MessageSquare className="h-4 w-4 shrink-0 text-[#E07A38]" />
                <span className="min-w-0 break-words">{t.common.bookConsultation}</span>
              </a>
            </div>

            {/* 4-Column Verified Metrics Grid */}
            <div className="mt-8 pt-6 border-t border-black/[0.09] dark:border-white/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-4">
              {metrics.map((metric) => (
                <div key={metric.label} className="min-w-0">
                  <div className="font-mono text-lg sm:text-2xl font-semibold tabular-nums text-[#0E1015] dark:text-[#F4F3EF] break-words">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs text-[#525663] dark:text-[#8E929F] leading-snug break-words">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Framed Architectural Portrait Card */}
          <div className="lg:col-span-5 w-full min-w-0">
            <SpotlightCard className="relative w-full max-w-full overflow-hidden rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
              <div className="relative aspect-[4/4.1] w-full overflow-hidden rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-[#07080A]">
                <img
                  src="/images/anas.png"
                  alt={t.nav.brand}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07080A] via-[#07080A]/80 to-transparent p-3.5 sm:p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-display text-sm font-bold text-[#F4F3EF] truncate">
                        {t.home.profileRole}
                      </div>
                      <div className="font-mono text-[10.5px] text-[#8E929F] truncate">
                        {t.home.profileSub}
                      </div>
                    </div>
                    <span className="inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-[#10B981] ring-4 ring-[#10B981]/20" />
                  </div>
                </div>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {stackBadges.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-black/[0.09] dark:border-white/[0.08] bg-[#F6F4EE] dark:bg-[#07080A] px-2.5 py-1 font-mono text-[10.5px] text-[#0E1015] dark:text-[#F4F3EF]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Section B: Flagship Engineering Case Studies Spotlight */}
      <section className="relative py-14 sm:py-16 border-t border-black/[0.09] dark:border-white/[0.08] max-w-6xl mx-auto px-3 sm:px-6">
        <Plus className="pointer-events-none absolute -top-2.5 start-3 sm:start-4 h-5 w-5 text-[#E07A38]/55" />
        <Plus className="pointer-events-none absolute -top-2.5 end-3 sm:end-4 h-5 w-5 text-[#E07A38]/55" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl min-w-0">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0E1015] dark:text-[#F4F3EF] break-words">
              {t.home.spotlight.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#525663] dark:text-[#8E929F] break-words">
              {t.home.spotlight.subtitle}
            </p>
          </div>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#E07A38] hover:text-[#F08C4B] self-start md:self-auto"
          >
            <span>{t.home.spotlight.viewArchive}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>

        <div className="mt-8 space-y-6">
          {flagships.map((project) => {
            const copy = t.portfolio.projects[project.key];
            const metricsList = project.metrics ? project.metrics[language] : [];
            return (
              <SpotlightCard
                as="article"
                key={project.id}
                className="group relative w-full max-w-full rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] overflow-hidden p-4 sm:p-6 lg:p-8 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] hover:border-[#E07A38]/45 transition-colors"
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
                          {project.serial} {'//'} {t.common.featured}
                        </span>
                        <span className="text-[#525663] dark:text-[#8E929F]">
                          {project.code[language]}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-lg sm:text-2xl font-bold tracking-tight text-[#0E1015] dark:text-[#F4F3EF] break-words">
                        {copy.title}
                      </h3>

                      <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#525663] dark:text-[#8E929F] break-words">
                        {copy.description}
                      </p>

                      {metricsList.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {metricsList.map((item) => (
                            <span
                              key={item}
                              className="rounded-lg border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#10B981]"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 6).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-black/[0.09] dark:border-white/[0.08] bg-[#F6F4EE] dark:bg-[#07080A] px-2.5 py-1 font-mono text-[11px] text-[#525663] dark:text-[#8E929F]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-stretch sm:items-center gap-2 pt-4 border-t border-black/[0.09] dark:border-white/[0.08]">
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
                        className="inline-flex max-w-full items-center justify-center gap-1.5 rounded-xl border border-black/[0.12] dark:border-white/[0.12] bg-[#F6F4EE] dark:bg-[#14171F] px-3.5 sm:px-4 py-2 text-xs font-medium leading-snug text-[#0E1015] dark:text-[#F4F3EF] hover:border-[#E07A38]/60 whitespace-normal break-words text-center active:scale-[0.98] transition-all"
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
      </section>

      {/* Section C: Core Architectural Domains Preview */}
      <section className="relative py-14 sm:py-16 border-t border-black/[0.09] dark:border-white/[0.08] max-w-6xl mx-auto px-3 sm:px-6">
        <Plus className="pointer-events-none absolute -top-2.5 start-3 sm:start-4 h-5 w-5 text-[#E07A38]/55" />
        <Plus className="pointer-events-none absolute -top-2.5 end-3 sm:end-4 h-5 w-5 text-[#E07A38]/55" />

        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0E1015] dark:text-[#F4F3EF] break-words">
            {t.home.domainsPreview.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#525663] dark:text-[#8E929F] break-words">
            {t.home.domainsPreview.subtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {t.home.domainsPreview.cards.map((card) => (
            <SpotlightCard
              key={card.index}
              className="w-full max-w-full overflow-hidden rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 sm:p-6 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] hover:border-[#E07A38]/45 transition-colors"
            >
              <div>
                <div className="font-mono text-xs font-semibold text-[#E07A38]">
                  {card.index}
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-[#0E1015] dark:text-[#F4F3EF]">
                  {card.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#525663] dark:text-[#8E929F]">
                  {card.description}
                </p>
              </div>
              <Link
                to={card.to}
                className="mt-6 inline-flex max-w-full items-center gap-1.5 font-mono text-xs font-medium leading-snug text-[#E07A38] hover:text-[#F08C4B] whitespace-normal break-words"
              >
                <span className="min-w-0 break-words">{card.linkText}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
            </SpotlightCard>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
