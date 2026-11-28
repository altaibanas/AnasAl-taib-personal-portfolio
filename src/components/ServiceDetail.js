import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  MessageSquare,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SpotlightCard from './SpotlightCard';

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const { t, isRTL } = useLanguage();
  const [openFaq, setOpenFaq] = useState(0);

  const servicesMap = {
    'web-development': t.services.items.webDevelopment,
    'uiux-design': t.services.items.uiuxDesign,
    'responsive-design': t.services.items.responsiveDesign,
    ecommerce: t.services.items.ecommerce,
    seo: t.services.items.seo,
    maintenance: t.services.items.maintenance,
  };

  const service = servicesMap[serviceId];
  const BackArrow = isRTL ? ArrowRight : ArrowLeft;

  if (!service) {
    return (
      <section
        dir={isRTL ? 'rtl' : 'ltr'}
        className="pt-32 pb-24 max-w-3xl mx-auto px-4 sm:px-6 text-center"
      >
        <div className="rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-8">
          <AlertCircle className="mx-auto h-10 w-10 text-[#E07A38]" />
          <h1 className="mt-4 font-display text-2xl font-bold text-[#0E1015] dark:text-[#F4F3EF]">
            {t.services.detail.notFoundTitle}
          </h1>
          <p className="mt-2 text-sm text-[#525663] dark:text-[#8E929F]">
            {t.services.detail.notFoundDesc}
          </p>
          <Link
            to="/services"
            className="mt-6 inline-flex max-w-full items-center justify-center gap-2 rounded-xl bg-[#E07A38] px-5 py-2.5 text-sm font-semibold leading-snug text-[#07080A] whitespace-normal break-words text-center"
          >
            <BackArrow className="h-4 w-4 shrink-0" />
            <span className="min-w-0 break-words">{t.common.backToServices}</span>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section
      dir={isRTL ? 'rtl' : 'ltr'}
      className="pt-24 sm:pt-28 pb-20 w-full max-w-6xl mx-auto px-3 sm:px-6 overflow-x-hidden"
    >
      <Link
        to="/services"
        className="inline-flex items-center gap-2 font-mono text-xs text-[#525663] dark:text-[#8E929F] hover:text-[#E07A38] transition-colors"
      >
        <BackArrow className="h-3.5 w-3.5 shrink-0" />
        <span>{t.common.backToServices}</span>
      </Link>

      <div className="mt-5 max-w-3xl animate-reveal">
        <span className="font-mono text-xs text-[#E07A38]">
          SERVICE BRIEF {'//'} {service.number}
        </span>
        <h1 className="mt-2 font-display text-2xl sm:text-5xl font-extrabold tracking-tight leading-tight break-words text-[#0E1015] dark:text-[#F4F3EF]">
          {service.title}
        </h1>
        <p className="mt-4 text-sm sm:text-lg leading-relaxed text-[#525663] dark:text-[#8E929F] break-words">
          {service.description}
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 min-w-0 w-full space-y-6">
          <SpotlightCard className="w-full max-w-full overflow-hidden rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 sm:p-6 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
            <h2 className="font-display text-lg font-bold text-[#0E1015] dark:text-[#F4F3EF]">
              {t.services.detail.overview}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525663] dark:text-[#8E929F]">
              {service.detailedDescription}
            </p>
          </SpotlightCard>

          <SpotlightCard className="rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-6 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
            <h2 className="font-display text-lg font-bold text-[#0E1015] dark:text-[#F4F3EF]">
              {t.services.detail.deliverables}
            </h2>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-2.5 rounded-xl border border-black/[0.07] dark:border-white/[0.07] bg-[#F6F4EE] dark:bg-[#07080A] p-3 text-xs sm:text-sm text-[#0E1015] dark:text-[#F4F3EF]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E07A38]" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard className="rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-6 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
            <h2 className="font-display text-lg font-bold text-[#0E1015] dark:text-[#F4F3EF]">
              {t.services.detail.process}
            </h2>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.process.map((step, index) => (
                <div
                  key={step.step}
                  className="rounded-xl border border-black/[0.07] dark:border-white/[0.07] bg-[#F6F4EE] dark:bg-[#07080A] p-4"
                >
                  <div className="font-mono text-xs text-[#E07A38]">
                    0{index + 1}
                  </div>
                  <h3 className="mt-1.5 font-display text-sm font-bold text-[#0E1015] dark:text-[#F4F3EF]">
                    {step.step}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#525663] dark:text-[#8E929F]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {service.faq && service.faq.length > 0 && (
            <SpotlightCard className="rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-6 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
              <h2 className="font-display text-lg font-bold text-[#0E1015] dark:text-[#F4F3EF]">
                {t.services.detail.faqTitle}
              </h2>
              <div className="mt-4 divide-y divide-black/[0.08] dark:divide-white/[0.08]">
                {service.faq.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q} className="py-3 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full max-w-full items-center justify-between gap-4 text-start text-sm font-semibold leading-snug text-[#0E1015] dark:text-[#F4F3EF] whitespace-normal break-words"
                      >
                        <span className="min-w-0 break-words">{item.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#E07A38] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#525663] dark:text-[#8E929F]">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </SpotlightCard>
          )}
        </div>

        <aside className="lg:col-span-4 min-w-0 w-full space-y-5">
          <SpotlightCard className="w-full max-w-full overflow-hidden rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 sm:p-6 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
            <h2 className="font-display text-lg font-bold text-[#0E1015] dark:text-[#F4F3EF]">
              {t.services.detail.bookTitle}
            </h2>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#525663] dark:text-[#8E929F]">
              {t.services.detail.bookDesc}
            </p>
            <div className="mt-5 space-y-2.5">
              <a
                href={`https://wa.me/967772692608?text=${encodeURIComponent(
                  service.title
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full max-w-full items-center justify-center gap-2 rounded-xl bg-[#E07A38] hover:bg-[#F08C4B] px-4 py-3 text-xs font-semibold leading-snug text-[#07080A] whitespace-normal break-words text-center active:scale-[0.98] transition-all"
              >
                <MessageSquare className="h-4 w-4 shrink-0" />
                <span className="min-w-0 break-words">{t.common.bookConsultation}</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex w-full max-w-full items-center justify-center gap-2 rounded-xl border border-black/[0.12] dark:border-white/[0.12] px-4 py-3 text-xs font-medium leading-snug text-[#0E1015] dark:text-[#F4F3EF] hover:border-[#E07A38]/60 whitespace-normal break-words text-center active:scale-[0.98] transition-all"
              >
                <span className="min-w-0 break-words">{t.services.cta.primary}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
            </div>
          </SpotlightCard>

          <SpotlightCard className="rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-6 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#E07A38]">
              {t.services.detail.stack}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {service.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-black/[0.09] dark:border-white/[0.08] bg-[#F6F4EE] dark:bg-[#07080A] px-3 py-1 font-mono text-xs text-[#0E1015] dark:text-[#F4F3EF]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </SpotlightCard>
        </aside>
      </div>
    </section>
  );
};

export default ServiceDetail;
