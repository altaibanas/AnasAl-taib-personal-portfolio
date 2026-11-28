import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  Code2,
  Gauge,
  Languages,
  Palette,
  ShoppingBag,
  Wrench,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SpotlightCard from './SpotlightCard';

const Services = () => {
  const { t, isRTL } = useLanguage();

  const serviceCards = [
    { id: 'web-development', icon: Code2, data: t.services.items.webDevelopment },
    { id: 'uiux-design', icon: Palette, data: t.services.items.uiuxDesign },
    { id: 'responsive-design', icon: Languages, data: t.services.items.responsiveDesign },
    { id: 'ecommerce', icon: ShoppingBag, data: t.services.items.ecommerce },
    { id: 'seo', icon: Gauge, data: t.services.items.seo },
    { id: 'maintenance', icon: Wrench, data: t.services.items.maintenance },
  ];

  return (
    <section
      id="services"
      dir={isRTL ? 'rtl' : 'ltr'}
      className="pt-24 sm:pt-28 pb-20 w-full max-w-6xl mx-auto px-3 sm:px-6 overflow-x-hidden"
    >
      <div className="max-w-3xl animate-reveal">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E07A38]">
          04 {'//'} {t.nav.services}
        </span>
        <h1 className="mt-2 font-display text-2xl sm:text-5xl font-extrabold tracking-tight leading-tight break-words text-[#0E1015] dark:text-[#F4F3EF]">
          {t.services.title}
        </h1>
        <p className="mt-4 text-sm sm:text-lg text-[#525663] dark:text-[#8E929F] leading-relaxed break-words">
          {t.services.description}
        </p>
      </div>

      {/* 6 Numbered Swiss Editorial Service Cards */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {serviceCards.map((service) => {
          const Icon = service.icon;
          return (
            <SpotlightCard
              as="article"
              key={service.id}
              className="group w-full max-w-full overflow-hidden rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 sm:p-6 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] hover:border-[#E07A38]/50 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E07A38]/35 bg-[#E07A38]/12 text-[#E07A38]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-medium text-[#E07A38]">
                    {service.data.number}
                  </span>
                </div>

                <h2 className="mt-5 font-display text-lg font-bold tracking-tight text-[#0E1015] dark:text-[#F4F3EF] break-words">
                  {service.data.title}
                </h2>

                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#525663] dark:text-[#8E929F] break-words">
                  {service.data.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-black/[0.07] dark:border-white/[0.07] pt-4">
                  {service.data.features.slice(0, 4).map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs text-[#0E1015] dark:text-[#F4F3EF]/90 break-words"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E07A38]" />
                      <span className="min-w-0">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-black/[0.07] dark:border-white/[0.07]">
                <Link
                  to={`/services/${service.id}`}
                  className="inline-flex w-full max-w-full items-center justify-between gap-2 rounded-xl border border-black/[0.1] dark:border-white/[0.1] bg-[#F6F4EE] dark:bg-[#07080A] px-4 py-2.5 text-xs font-semibold leading-snug text-start text-[#0E1015] dark:text-[#F4F3EF] group-hover:border-[#E07A38]/60 group-hover:text-[#E07A38] whitespace-normal break-words active:scale-[0.98] transition-all"
                >
                  <span className="min-w-0 break-words">{t.common.learnMore}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </Link>
              </div>
            </SpotlightCard>
          );
        })}
      </div>

      {/* 4-Stage Engineering Delivery Pipeline */}
      <div className="mt-16 border-t border-black/[0.09] dark:border-white/[0.08] pt-12">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0E1015] dark:text-[#F4F3EF] break-words">
          {t.services.pipeline.title}
        </h2>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.services.pipeline.steps.map((step) => (
            <SpotlightCard
              key={step.number}
              className="w-full max-w-full overflow-hidden rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 sm:p-6 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]"
            >
              <div>
                <div className="font-mono text-xs font-medium text-[#E07A38]">
                  {step.number}
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-[#0E1015] dark:text-[#F4F3EF] break-words">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#525663] dark:text-[#8E929F] break-words">
                  {step.description}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* CTA */}
      <SpotlightCard className="mt-12 w-full max-w-full overflow-hidden rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 sm:p-8 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl min-w-0">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0E1015] dark:text-[#F4F3EF] break-words">
              {t.services.cta.title}
            </h2>
            <p className="mt-2 text-sm text-[#525663] dark:text-[#8E929F] break-words">
              {t.services.cta.description}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <Link
              to="/contact"
              className="inline-flex w-full sm:w-auto max-w-full items-center justify-center gap-2 rounded-xl bg-[#E07A38] hover:bg-[#F08C4B] px-5 py-3 text-sm font-semibold leading-snug text-[#07080A] whitespace-normal break-words text-center active:scale-[0.98] transition-all"
            >
              <span className="min-w-0 break-words">{t.services.cta.primary}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex w-full sm:w-auto max-w-full items-center justify-center gap-2 rounded-xl border border-black/[0.12] dark:border-white/[0.12] px-5 py-3 text-sm font-medium leading-snug text-[#0E1015] dark:text-[#F4F3EF] hover:border-[#E07A38]/60 whitespace-normal break-words text-center active:scale-[0.98] transition-all"
            >
              <span className="min-w-0 break-words">{t.services.cta.secondary}</span>
            </Link>
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
};

export default Services;
