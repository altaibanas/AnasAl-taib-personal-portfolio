import React from 'react';
import {
  Copy,
  Cpu,
  Download,
  Gauge,
  Languages,
  Layers,
  MessageSquare,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useUI } from '../context/UIContext';
import SpotlightCard from './SpotlightCard';

const About = () => {
  const { t, isRTL } = useLanguage();
  const { copyToClipboard } = useUI();

  const metadataRows = [
    { label: t.about.metadata.degreeLabel, value: t.about.metadata.degreeValue },
    { label: t.about.metadata.roleLabel, value: t.about.metadata.roleValue },
    { label: t.about.metadata.locationLabel, value: t.about.metadata.locationValue },
    { label: t.about.metadata.languagesLabel, value: t.about.metadata.languagesValue },
  ];

  const pillars = [
    {
      index: '01',
      icon: Cpu,
      title: t.about.pillars.concurrency.title,
      description: t.about.pillars.concurrency.description,
    },
    {
      index: '02',
      icon: Languages,
      title: t.about.pillars.rtl.title,
      description: t.about.pillars.rtl.description,
    },
    {
      index: '03',
      icon: Gauge,
      title: t.about.pillars.performance.title,
      description: t.about.pillars.performance.description,
    },
    {
      index: '04',
      icon: Layers,
      title: t.about.pillars.designSystems.title,
      description: t.about.pillars.designSystems.description,
    },
  ];

  return (
    <section
      id="about"
      dir={isRTL ? 'rtl' : 'ltr'}
      className="pt-24 sm:pt-28 pb-20 w-full max-w-6xl mx-auto px-3 sm:px-6 overflow-x-hidden"
    >
      <div className="max-w-3xl animate-reveal">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E07A38]">
          02 {'//'} {t.nav.about}
        </span>
        <h1 className="mt-2 font-display text-2xl sm:text-5xl font-extrabold tracking-tight leading-tight break-words text-[#0E1015] dark:text-[#F4F3EF]">
          {t.about.title}
        </h1>
        <p className="mt-4 text-sm sm:text-lg text-[#525663] dark:text-[#8E929F] leading-relaxed break-words">
          {t.about.subtitle}
        </p>
      </div>

      {/* Executive Engineering Dossier */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 min-w-0 w-full space-y-5">
          <SpotlightCard className="w-full max-w-full overflow-hidden rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 sm:p-6 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
            <div className="aspect-[4/4.2] w-full overflow-hidden rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-[#07080A]">
              <img
                src="/images/anas.png"
                alt={t.nav.brand}
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={`${process.env.PUBLIC_URL}/AnasAl-taibCV.pdf`}
                download
                className="inline-flex w-full max-w-full items-center justify-center gap-2 rounded-xl bg-[#E07A38] hover:bg-[#F08C4B] px-3.5 py-2.5 text-xs font-semibold leading-snug text-[#07080A] whitespace-normal break-words text-center active:scale-[0.98] transition-all"
              >
                <Download className="h-3.5 w-3.5 shrink-0" />
                <span className="min-w-0 break-words">{t.about.downloadCV}</span>
              </a>

              <a
                href="https://wa.me/967772692608"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full max-w-full items-center justify-center gap-2 rounded-xl border border-black/[0.12] dark:border-white/[0.12] bg-[#F6F4EE] dark:bg-[#14171F] px-3.5 py-2.5 text-xs font-medium leading-snug text-[#0E1015] dark:text-[#F4F3EF] hover:border-[#E07A38]/60 whitespace-normal break-words text-center active:scale-[0.98] transition-all"
              >
                <MessageSquare className="h-3.5 w-3.5 shrink-0 text-[#E07A38]" />
                <span className="min-w-0 break-words">{t.common.bookConsultation}</span>
              </a>
            </div>
          </SpotlightCard>

          {/* Verified Credentials & 1-Click Copyable Contact Card */}
          <SpotlightCard className="w-full max-w-full overflow-hidden rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 sm:p-6 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#E07A38]">
              {t.about.metadata.title}
            </h2>

            <dl className="mt-4 divide-y divide-black/[0.07] dark:divide-white/[0.07]">
              {metadataRows.map((row) => (
                <div
                  key={row.label}
                  className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs sm:text-sm"
                >
                  <dt className="font-mono text-[#525663] dark:text-[#8E929F] shrink-0">
                    {row.label}
                  </dt>
                  <dd className="font-medium text-[#0E1015] dark:text-[#F4F3EF] sm:text-end break-words min-w-0">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Copyable Contact Pills */}
            <div className="mt-4 space-y-2 border-t border-black/[0.07] dark:border-white/[0.07] pt-4">
              <button
                type="button"
                onClick={() =>
                  copyToClipboard(
                    'anasaltaib96@gmail.com',
                    `${t.common.copied}: anasaltaib96@gmail.com`
                  )
                }
                className="flex flex-wrap w-full max-w-full items-center justify-between gap-2 rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-[#F6F4EE] dark:bg-[#07080A] px-3 py-2 font-mono text-xs leading-snug text-start text-[#0E1015] dark:text-[#F4F3EF] hover:border-[#E07A38]/55 whitespace-normal break-words active:scale-[0.99] transition-all"
              >
                <span className="min-w-0 break-words text-[#525663] dark:text-[#8E929F]">
                  {t.about.metadata.emailLabel}:
                </span>
                <span className="inline-flex max-w-full items-center gap-1.5 text-[#E07A38] min-w-0">
                  <span className="min-w-0 break-all">anasaltaib96@gmail.com</span>
                  <Copy className="h-3.5 w-3.5 shrink-0" />
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  copyToClipboard(
                    '+967772692608',
                    `${t.common.copied}: +967 772 692 608`
                  )
                }
                className="flex flex-wrap w-full max-w-full items-center justify-between gap-2 rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-[#F6F4EE] dark:bg-[#07080A] px-3 py-2 font-mono text-xs leading-snug text-start text-[#0E1015] dark:text-[#F4F3EF] hover:border-[#10B981]/55 whitespace-normal break-words active:scale-[0.99] transition-all"
              >
                <span className="min-w-0 break-words text-[#525663] dark:text-[#8E929F]">
                  {t.about.metadata.phoneLabel}:
                </span>
                <span dir="ltr" className="inline-flex max-w-full items-center gap-1.5 text-[#10B981] min-w-0">
                  <span className="min-w-0 break-words">+967 772 692 608</span>
                  <Copy className="h-3.5 w-3.5 shrink-0" />
                </span>
              </button>
            </div>
          </SpotlightCard>
        </div>

        {/* Bio & Architectural Pillars */}
        <div className="lg:col-span-7 min-w-0 w-full space-y-6">
          <SpotlightCard className="w-full max-w-full overflow-hidden rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 sm:p-6 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
            <h2 className="font-display text-xl sm:text-3xl font-bold tracking-tight leading-snug text-[#0E1015] dark:text-[#F4F3EF] break-words">
              {t.about.heading}
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#525663] dark:text-[#8E929F] break-words">
              {t.about.description1}
            </p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#525663] dark:text-[#8E929F] break-words">
              {t.about.description2}
            </p>
          </SpotlightCard>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <SpotlightCard
                  key={pillar.index}
                  className="w-full max-w-full overflow-hidden rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 sm:p-6 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] hover:border-[#E07A38]/45 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E07A38]/35 bg-[#E07A38]/12 text-[#E07A38]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-xs text-[#525663] dark:text-[#8E929F]">
                        {pillar.index}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-[#0E1015] dark:text-[#F4F3EF] break-words">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#525663] dark:text-[#8E929F] break-words">
                      {pillar.description}
                    </p>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
