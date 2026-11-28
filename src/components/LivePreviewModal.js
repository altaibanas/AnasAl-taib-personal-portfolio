import React, { useState, useEffect } from 'react';
import {
  ExternalLink,
  Layers,
  Monitor,
  Smartphone,
  Tablet,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useUI } from '../context/UIContext';
import ProjectVisual from './ProjectVisual';

const LivePreviewModal = () => {
  const { previewProject, closePreview, openArchitecture } = useUI();
  const { t, isRTL } = useLanguage();
  const [viewport, setViewport] = useState('desktop');

  useEffect(() => {
    setViewport('desktop');
  }, [previewProject]);

  if (!previewProject) return null;

  const projectCopy = t.portfolio.projects[previewProject.key];

  const viewportOptions = [
    { id: 'desktop', label: t.modals.desktop, icon: Monitor, widthClass: 'w-full' },
    { id: 'tablet', label: t.modals.tablet, icon: Tablet, widthClass: 'w-[768px] max-w-full' },
    { id: 'mobile', label: t.modals.mobile, icon: Smartphone, widthClass: 'w-[375px] max-w-full' },
  ];

  const activeViewport =
    viewportOptions.find((v) => v.id === viewport) || viewportOptions[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="live-preview-title"
      onClick={closePreview}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-5 backdrop-blur-md"
    >
      <div
        dir={isRTL ? 'rtl' : 'ltr'}
        onClick={(e) => e.stopPropagation()}
        className="flex h-[90dvh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-black/[0.12] dark:border-white/[0.1] bg-[#F6F4EE] dark:bg-[#0E1015] shadow-2xl animate-reveal"
      >
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 border-b border-black/[0.09] dark:border-white/[0.08] px-3 sm:px-6 py-3">
          <div className="min-w-0 flex-1">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#E07A38]">
              {previewProject.serial} {'//'} {t.modals.livePreviewTitle}
            </div>
            <h2
              id="live-preview-title"
              className="truncate font-display text-sm sm:text-base font-bold text-[#0E1015] dark:text-[#F4F3EF]"
            >
              {projectCopy.title}
            </h2>
          </div>

          {/* Viewport Switcher */}
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#07080A] p-1 max-w-full">
            {viewportOptions.map((opt) => {
              const Icon = opt.icon;
              const active = opt.id === viewport;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setViewport(opt.id)}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-[11px] leading-snug max-w-full whitespace-normal break-words text-center transition-all ${
                    active
                      ? 'bg-[#E07A38] text-[#07080A] font-semibold'
                      : 'text-[#525663] dark:text-[#8E929F] hover:text-[#0E1015] dark:hover:text-[#F4F3EF]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden sm:inline min-w-0 break-words">{opt.label}</span>
                </button>
              );
            })}
          </div>

          {/* External & Close Controls */}
          <div className="flex flex-wrap items-center gap-2 max-w-full">
            <button
              type="button"
              onClick={() => openArchitecture(previewProject)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-black/[0.1] dark:border-white/[0.1] px-3 py-1.5 font-mono text-[11px] leading-snug text-[#0E1015] dark:text-[#F4F3EF] hover:border-[#E07A38]/60 max-w-full whitespace-normal break-words text-center"
            >
              <Layers className="h-3.5 w-3.5 shrink-0 text-[#E07A38]" />
              <span className="hidden md:inline min-w-0 break-words">{t.common.inspectArchitecture}</span>
            </button>

            {previewProject.liveUrl && (
              <a
                href={previewProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#E07A38] hover:bg-[#F08C4B] px-3.5 py-1.5 text-xs font-semibold leading-snug text-[#07080A] max-w-full whitespace-normal break-words text-center active:scale-[0.98] transition-all"
              >
                <span className="min-w-0 break-words">{t.modals.openExternal}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            )}

            <button
              type="button"
              onClick={closePreview}
              aria-label={t.common.close}
              className="rounded-xl border border-black/[0.09] dark:border-white/[0.08] p-1.5 text-[#525663] dark:text-[#8E929F] hover:text-[#0E1015] dark:hover:text-[#F4F3EF]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Responsive Frame Canvas */}
        <div className="flex-1 overflow-auto bg-[#ECE9E0]/60 dark:bg-[#07080A] p-4 flex flex-col items-center justify-center">
          <div
            className={`${activeViewport.widthClass} h-full min-h-[420px] overflow-hidden rounded-xl border border-black/[0.12] dark:border-white/[0.12] bg-[#0E1015] shadow-2xl transition-all duration-300 flex flex-col`}
          >
            {previewProject.liveUrl ? (
              <iframe
                src={previewProject.liveUrl}
                title={projectCopy.title}
                className="h-full w-full flex-1 bg-white"
                loading="lazy"
              />
            ) : (
              <div className="flex h-full flex-col justify-between p-4 sm:p-6 overflow-y-auto">
                <div className="mb-3 rounded-xl border border-[#E07A38]/35 bg-[#E07A38]/10 px-3.5 py-2 font-mono text-[11px] text-[#E07A38]">
                  {t.modals.internalBlueprintNote}
                </div>
                <div className="flex-1 min-h-[280px] overflow-hidden rounded-xl border border-white/[0.08]">
                  <ProjectVisual
                    project={previewProject}
                    title={projectCopy.title}
                    isRTL={isRTL}
                  />
                </div>
                <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#8E929F]">
                  {projectCopy.description}
                </p>
              </div>
            )}
          </div>
        </div>

        {previewProject.liveUrl && (
          <div className="border-t border-black/[0.08] dark:border-white/[0.08] px-4 py-2 text-center font-mono text-[11px] text-[#525663] dark:text-[#8E929F]">
            {t.modals.iframeNotice}
          </div>
        )}
      </div>
    </div>
  );
};

export default LivePreviewModal;
