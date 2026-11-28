import React, { useState, useEffect } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useUI } from '../context/UIContext';
import SpotlightCard from './SpotlightCard';

const Contact = () => {
  const { t, language, isRTL } = useLanguage();
  const { copyToClipboard } = useUI();

  const [systemType, setSystemType] = useState(t.contact.configurator.systemTypes[0]);
  const [selectedModules, setSelectedModules] = useState([
    t.contact.configurator.modules[0],
  ]);
  const [budget, setBudget] = useState(t.contact.configurator.budgets[1]);
  const [timeline, setTimeline] = useState(t.contact.configurator.timelines[0]);
  const [clientData, setClientData] = useState({
    name: '',
    email: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [lockedBrief, setLockedBrief] = useState(null);

  useEffect(() => {
    setSystemType(t.contact.configurator.systemTypes[0]);
    setSelectedModules([t.contact.configurator.modules[0]]);
    setBudget(t.contact.configurator.budgets[1]);
    setTimeline(t.contact.configurator.timelines[0]);
    setLockedBrief(null);
  }, [language, t]);

  const toggleModule = (mod) => {
    setSelectedModules((prev) =>
      prev.includes(mod) ? prev.filter((m) => m !== mod) : [...prev, mod]
    );
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setClientData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const buildBriefText = (data = clientData) =>
    [
      `=== ENGINEERING PROJECT BRIEF ===`,
      `System Type: ${systemType}`,
      `Modules: ${
        selectedModules.length > 0 ? selectedModules.join(', ') : 'Core Architecture'
      }`,
      `Budget Tier: ${budget}`,
      `Target Timeline: ${timeline}`,
      `Client: ${data.name || '—'}`,
      `Email: ${data.email || '—'}`,
      `Notes: ${data.notes || '—'}`,
    ].join('\n');

  const handleLockBrief = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (clientData.name.trim().length < 2) {
      nextErrors.name = t.contact.configurator.errors.name;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientData.email.trim())) {
      nextErrors.email = t.contact.configurator.errors.email;
    }
    if (clientData.notes.trim().length < 10) {
      nextErrors.notes = t.contact.configurator.errors.notes;
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setLockedBrief(buildBriefText(clientData));
  };

  const inputBaseClass =
    'w-full rounded-xl border border-black/[0.12] dark:border-white/[0.1] bg-[#F6F4EE] dark:bg-[#07080A] px-4 py-3 text-base sm:text-sm text-[#0E1015] dark:text-[#F4F3EF] placeholder:text-[#525663]/70 dark:placeholder:text-[#8E929F]/70 focus:border-[#E07A38] focus:outline-none focus:ring-2 focus:ring-[#E07A38]/25 transition-colors';

  const livePreviewText = buildBriefText();

  return (
    <section
      id="contact"
      dir={isRTL ? 'rtl' : 'ltr'}
      className="pt-24 sm:pt-28 pb-20 w-full max-w-6xl mx-auto px-3 sm:px-6 overflow-x-hidden"
    >
      <div className="max-w-3xl animate-reveal">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E07A38]">
          06 {'//'} {t.nav.contact}
        </span>
        <h1 className="mt-2 font-display text-2xl sm:text-5xl font-extrabold tracking-tight leading-tight break-words text-[#0E1015] dark:text-[#F4F3EF]">
          {t.contact.title}
        </h1>
        <p className="mt-4 text-sm sm:text-lg text-[#525663] dark:text-[#8E929F] leading-relaxed break-words">
          {t.contact.description}
        </p>
      </div>

      {/* Contact Info Strip */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="flex w-full max-w-full overflow-hidden items-center gap-3 rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 sm:p-5">
          <MapPin className="h-4 w-4 shrink-0 text-[#E07A38]" />
          <div className="min-w-0">
            <div className="font-mono text-[10px] text-[#525663] dark:text-[#8E929F]">
              {t.contact.info.locationLabel}
            </div>
            <div className="text-xs sm:text-sm font-medium text-[#0E1015] dark:text-[#F4F3EF] break-words">
              {t.contact.info.locationValue}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            copyToClipboard(
              'anasaltaib96@gmail.com',
              `${t.common.copied}: anasaltaib96@gmail.com`
            )
          }
          className="flex w-full max-w-full overflow-hidden items-center justify-between gap-3 rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 sm:p-5 text-start hover:border-[#E07A38]/55 transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <Mail className="h-4 w-4 shrink-0 text-[#E07A38]" />
            <div className="min-w-0">
              <div className="font-mono text-[10px] text-[#525663] dark:text-[#8E929F]">
                {t.contact.info.emailLabel}
              </div>
              <div className="break-all font-mono text-xs font-medium text-[#0E1015] dark:text-[#F4F3EF]">
                {t.contact.info.emailValue}
              </div>
            </div>
          </div>
          <Copy className="h-3.5 w-3.5 shrink-0 text-[#E07A38]" />
        </button>

        <a
          href="https://wa.me/967772692608"
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full max-w-full overflow-hidden items-center gap-3 rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 sm:p-5 hover:border-[#10B981]/55 transition-colors"
        >
          <Phone className="h-4 w-4 shrink-0 text-[#10B981]" />
          <div className="min-w-0">
            <div className="font-mono text-[10px] text-[#525663] dark:text-[#8E929F]">
              {t.contact.info.phoneLabel}
            </div>
            <div dir="ltr" className="font-mono text-xs font-medium text-[#0E1015] dark:text-[#F4F3EF]">
              {t.contact.info.phoneValue}
            </div>
          </div>
        </a>

        <div className="flex w-full max-w-full overflow-hidden items-center gap-3 rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 sm:p-5">
          <Clock className="h-4 w-4 shrink-0 text-[#E07A38]" />
          <div className="min-w-0">
            <div className="font-mono text-[10px] text-[#525663] dark:text-[#8E929F]">
              {t.contact.info.hoursLabel}
            </div>
            <div className="text-xs font-medium text-[#0E1015] dark:text-[#F4F3EF] break-words">
              {t.contact.info.hoursValue}
            </div>
          </div>
        </div>
      </div>

      {/* 4-Step Interactive Project Configurator */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 min-w-0 w-full space-y-5">
          {lockedBrief ? (
            <SpotlightCard className="w-full max-w-full overflow-hidden rounded-2xl border border-[#10B981]/40 bg-[#ECE9E0] dark:bg-[#0E1015] p-4 sm:p-6 animate-reveal">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#10B981]">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span className="break-words">{t.contact.configurator.confirmedBadge}</span>
                </div>

                <h2 className="mt-4 font-display text-xl sm:text-2xl font-bold text-[#0E1015] dark:text-[#F4F3EF] break-words">
                  {t.contact.configurator.confirmedTitle}
                </h2>
                <p className="mt-2 text-sm text-[#525663] dark:text-[#8E929F] break-words">
                  {t.contact.configurator.confirmedSubtitle}
                </p>

                <pre className="mt-5 max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-[#F6F4EE] dark:bg-[#07080A] p-4 font-mono text-xs leading-relaxed text-[#0E1015] dark:text-[#F4F3EF]">
                  {lockedBrief}
                </pre>

                <div className="mt-6 flex flex-wrap items-stretch sm:items-center gap-2.5">
                  <a
                    href={`https://wa.me/967772692608?text=${encodeURIComponent(
                      lockedBrief
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full sm:w-auto max-w-full items-center justify-center gap-2 rounded-xl bg-[#E07A38] hover:bg-[#F08C4B] px-5 py-3 text-xs sm:text-sm font-semibold leading-snug text-[#07080A] whitespace-normal break-words text-center active:scale-[0.98] transition-all"
                  >
                    <MessageSquare className="h-4 w-4 shrink-0" />
                    <span className="min-w-0 break-words">{t.contact.configurator.sendWhatsApp}</span>
                  </a>

                  <a
                    href={`mailto:anasaltaib96@gmail.com?subject=${encodeURIComponent(
                      `Project Inquiry: ${systemType}`
                    )}&body=${encodeURIComponent(lockedBrief)}`}
                    className="inline-flex w-full sm:w-auto max-w-full items-center justify-center gap-2 rounded-xl border border-black/[0.12] dark:border-white/[0.12] bg-[#F6F4EE] dark:bg-[#14171F] px-5 py-3 text-xs sm:text-sm font-medium leading-snug text-[#0E1015] dark:text-[#F4F3EF] hover:border-[#E07A38]/60 whitespace-normal break-words text-center active:scale-[0.98] transition-all"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#E07A38]" />
                    <span className="min-w-0 break-words">{t.contact.configurator.sendEmail}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setLockedBrief(null)}
                    className="inline-flex max-w-full items-center justify-center gap-1.5 rounded-xl px-4 py-3 font-mono text-xs leading-snug text-[#525663] dark:text-[#8E929F] hover:text-[#0E1015] dark:hover:text-[#F4F3EF] whitespace-normal break-words text-center"
                  >
                    <RotateCcw className="h-3.5 w-3.5 shrink-0" />
                    <span className="min-w-0 break-words">{t.contact.configurator.editBrief}</span>
                  </button>
                </div>
              </div>
            </SpotlightCard>
          ) : (
            <form
              noValidate
              onSubmit={handleLockBrief}
              className="w-full max-w-full overflow-hidden space-y-5 rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 sm:p-6 space-y-5 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
            >
              {/* Step 1: System Type */}
              <div>
                <h2 className="font-mono text-xs uppercase tracking-wider text-[#E07A38]">
                  {t.contact.configurator.step1Title}
                </h2>
                <div className="mt-3 flex flex-wrap gap-2 max-w-full">
                  {t.contact.configurator.systemTypes.map((type) => {
                    const active = systemType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setSystemType(type)}
                        className={`inline-flex max-w-full items-center justify-center rounded-xl px-3.5 py-2 text-xs sm:text-sm leading-snug text-start font-medium whitespace-normal break-words active:scale-[0.98] transition-all ${
                          active
                            ? 'bg-[#E07A38] text-[#07080A] font-semibold'
                            : 'border border-black/[0.09] dark:border-white/[0.08] bg-[#F6F4EE] dark:bg-[#07080A] text-[#0E1015] dark:text-[#F4F3EF] hover:border-[#E07A38]/55'
                        }`}
                      >
                        <span className="min-w-0 break-words">{type}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Technical Modules */}
              <div className="border-t border-black/[0.07] dark:border-white/[0.07] pt-5">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[#E07A38]">
                  {t.contact.configurator.step2Title}
                </h2>
                <div className="mt-3 flex flex-wrap gap-2 max-w-full">
                  {t.contact.configurator.modules.map((mod) => {
                    const checked = selectedModules.includes(mod);
                    return (
                      <button
                        key={mod}
                        type="button"
                        onClick={() => toggleModule(mod)}
                        className={`inline-flex max-w-full items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm leading-snug text-start font-medium whitespace-normal break-words active:scale-[0.98] transition-all ${
                          checked
                            ? 'border border-[#10B981]/45 bg-[#10B981]/12 text-[#10B981]'
                            : 'border border-black/[0.09] dark:border-white/[0.08] bg-[#F6F4EE] dark:bg-[#07080A] text-[#525663] dark:text-[#8E929F] hover:text-[#0E1015] dark:hover:text-[#F4F3EF]'
                        }`}
                      >
                        {checked && <Check className="h-3.5 w-3.5 shrink-0" />}
                        <span className="min-w-0 break-words">{mod}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Budget Tier & Timeline */}
              <div className="border-t border-black/[0.07] dark:border-white/[0.07] pt-5">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[#E07A38]">
                  {t.contact.configurator.step3Title}
                </h2>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <div className="mb-2 font-mono text-[11px] text-[#525663] dark:text-[#8E929F]">
                      {t.contact.configurator.budgetLabel}
                    </div>
                    <div className="flex flex-wrap gap-2 max-w-full">
                      {t.contact.configurator.budgets.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBudget(b)}
                          className={`inline-flex max-w-full items-center justify-center rounded-xl px-3 py-2 font-mono text-xs sm:text-sm leading-snug text-start whitespace-normal break-words active:scale-[0.98] transition-all ${
                            budget === b
                              ? 'bg-[#E07A38] text-[#07080A] font-semibold'
                              : 'border border-black/[0.09] dark:border-white/[0.08] bg-[#F6F4EE] dark:bg-[#07080A] text-[#0E1015] dark:text-[#F4F3EF]'
                          }`}
                        >
                          <span className="min-w-0 break-words">{b}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 font-mono text-[11px] text-[#525663] dark:text-[#8E929F]">
                      {t.contact.configurator.timelineLabel}
                    </div>
                    <div className="flex flex-wrap gap-2 max-w-full">
                      {t.contact.configurator.timelines.map((tl) => (
                        <button
                          key={tl}
                          type="button"
                          onClick={() => setTimeline(tl)}
                          className={`inline-flex max-w-full items-center justify-center rounded-xl px-3 py-2 font-mono text-xs sm:text-sm leading-snug text-start whitespace-normal break-words active:scale-[0.98] transition-all ${
                            timeline === tl
                              ? 'bg-[#E07A38] text-[#07080A] font-semibold'
                              : 'border border-black/[0.09] dark:border-white/[0.08] bg-[#F6F4EE] dark:bg-[#07080A] text-[#0E1015] dark:text-[#F4F3EF]'
                          }`}
                        >
                          <span className="min-w-0 break-words">{tl}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 4: Client Details */}
              <div className="border-t border-black/[0.07] dark:border-white/[0.07] pt-5 space-y-4">
                <h2 className="font-mono text-xs uppercase tracking-wider text-[#E07A38]">
                  {t.contact.configurator.step4Title}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="cfg-name"
                      className="font-mono text-xs font-medium text-[#0E1015] dark:text-[#F4F3EF]"
                    >
                      {t.contact.configurator.nameLabel}
                    </label>
                    <input
                      id="cfg-name"
                      name="name"
                      type="text"
                      value={clientData.name}
                      onChange={handleInputChange}
                      placeholder={t.contact.configurator.namePlaceholder}
                      className={inputBaseClass}
                    />
                    {errors.name && (
                      <span className="text-xs text-red-500">{errors.name}</span>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="cfg-email"
                      className="font-mono text-xs font-medium text-[#0E1015] dark:text-[#F4F3EF]"
                    >
                      {t.contact.configurator.emailLabel}
                    </label>
                    <input
                      id="cfg-email"
                      name="email"
                      type="email"
                      value={clientData.email}
                      onChange={handleInputChange}
                      placeholder={t.contact.configurator.emailPlaceholder}
                      className={inputBaseClass}
                    />
                    {errors.email && (
                      <span className="text-xs text-red-500">{errors.email}</span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="cfg-notes"
                    className="font-mono text-xs font-medium text-[#0E1015] dark:text-[#F4F3EF]"
                  >
                    {t.contact.configurator.notesLabel}
                  </label>
                  <textarea
                    id="cfg-notes"
                    name="notes"
                    rows={4}
                    value={clientData.notes}
                    onChange={handleInputChange}
                    placeholder={t.contact.configurator.notesPlaceholder}
                    className={inputBaseClass}
                  />
                  {errors.notes && (
                    <span className="text-xs text-red-500">{errors.notes}</span>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full max-w-full items-center justify-center gap-2 rounded-xl bg-[#E07A38] hover:bg-[#F08C4B] px-6 py-3.5 text-sm font-semibold leading-snug text-[#07080A] whitespace-normal break-words text-center active:scale-[0.98] transition-all"
                >
                  <Lock className="h-4 w-4 shrink-0" />
                  <span className="min-w-0 break-words">{t.contact.configurator.submit}</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Live Engineering Brief Preview Panel */}
        <aside className="lg:col-span-5 min-w-0 w-full">
          <SpotlightCard className="w-full max-w-full overflow-hidden rounded-2xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#0E1015] p-4 sm:p-6 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.07] dark:border-white/[0.07] pb-3.5">
              <span className="font-mono text-xs uppercase tracking-wider text-[#E07A38] break-words">
                {t.contact.configurator.previewTitle}
              </span>
              <button
                type="button"
                onClick={() => copyToClipboard(livePreviewText, t.common.copied)}
                className="inline-flex shrink-0 max-w-full items-center justify-center gap-1.5 rounded-lg border border-black/[0.09] dark:border-white/[0.08] bg-[#F6F4EE] dark:bg-[#07080A] px-2.5 py-1 font-mono text-[11px] leading-snug text-[#0E1015] dark:text-[#F4F3EF] hover:border-[#E07A38]/55 whitespace-normal break-words text-center active:scale-[0.98] transition-all"
              >
                <Copy className="h-3 w-3 shrink-0 text-[#E07A38]" />
                <span className="min-w-0 break-words">{t.contact.configurator.copyBrief}</span>
              </button>
            </div>

            <pre className="mt-4 max-w-full overflow-x-auto whitespace-pre-wrap break-words rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-[#F6F4EE] dark:bg-[#07080A] p-4 font-mono text-xs leading-relaxed text-[#0E1015] dark:text-[#F4F3EF]">
              {livePreviewText}
            </pre>

            <div className="mt-4 flex flex-col sm:flex-row flex-wrap gap-2">
              <a
                href={`https://wa.me/967772692608?text=${encodeURIComponent(
                  livePreviewText
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto sm:flex-1 max-w-full items-center justify-center gap-2 rounded-xl border border-[#10B981]/35 bg-[#10B981]/10 px-4 py-2.5 text-xs font-semibold leading-snug text-[#10B981] hover:bg-[#10B981] hover:text-[#07080A] whitespace-normal break-words text-center transition-all"
              >
                <MessageSquare className="h-3.5 w-3.5 shrink-0" />
                <span className="min-w-0 break-words">{t.contact.configurator.sendWhatsApp}</span>
              </a>

              <a
                href={`mailto:anasaltaib96@gmail.com?subject=${encodeURIComponent(
                  `Project Brief: ${systemType}`
                )}&body=${encodeURIComponent(livePreviewText)}`}
                className="inline-flex w-full sm:w-auto sm:flex-1 max-w-full items-center justify-center gap-2 rounded-xl border border-black/[0.1] dark:border-white/[0.1] bg-[#F6F4EE] dark:bg-[#14171F] px-4 py-2.5 text-xs font-medium leading-snug text-[#0E1015] dark:text-[#F4F3EF] hover:border-[#E07A38]/60 whitespace-normal break-words text-center transition-all"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#E07A38]" />
                <span className="min-w-0 break-words">{t.contact.configurator.sendEmail}</span>
              </a>
            </div>
          </SpotlightCard>
        </aside>
      </div>
    </section>
  );
};

export default Contact;
