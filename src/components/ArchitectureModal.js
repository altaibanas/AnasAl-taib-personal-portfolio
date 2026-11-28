import React, { useState, useEffect } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Code2,
  Cpu,
  Layers,
  MessageSquare,
  Monitor,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useUI } from '../context/UIContext';
import { getDefaultBlueprintForProject } from '../data/portfolioData';

const ArchitectureModal = () => {
  const { architectureProject, closeArchitecture, openPreview } = useUI();
  const { t, language, isRTL } = useLanguage();
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);

  useEffect(() => {
    setActiveNodeIndex(0);
  }, [architectureProject]);

  if (!architectureProject) return null;

  const projectCopy = t.portfolio.projects[architectureProject.key];
  const blueprint = getDefaultBlueprintForProject(
    architectureProject,
    language,
    projectCopy
  );
  const activeNode = blueprint.nodes[activeNodeIndex] || blueprint.nodes[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="arch-modal-title"
      onClick={closeArchitecture}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
    >
      <div
        dir={isRTL ? 'rtl' : 'ltr'}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-black/[0.12] dark:border-white/[0.1] bg-[#F6F4EE] dark:bg-[#0E1015] p-5 sm:p-7 shadow-2xl animate-reveal"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-black/[0.09] dark:border-white/[0.08] pb-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#E07A38]">
              <Layers className="h-3.5 w-3.5" />
              <span>
                {architectureProject.serial} {'//'} {t.modals.architectureTitle}
              </span>
            </div>
            <h2
              id="arch-modal-title"
              className="mt-1.5 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0E1015] dark:text-[#F4F3EF]"
            >
              {projectCopy.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={closeArchitecture}
            aria-label={t.common.close}
            className="rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-white/60 dark:bg-[#14171F] p-2 text-[#525663] dark:text-[#8E929F] hover:text-[#0E1015] dark:hover:text-[#F4F3EF] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Interactive Visual System Flow Diagram */}
        <div className="mt-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider text-[#525663] dark:text-[#8E929F]">
              {t.modals.flowLabel}
            </span>
            <span className="font-mono text-[11px] text-[#10B981]">
              {architectureProject.code[language]}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-2.5 items-stretch">
            {blueprint.nodes.map((node, idx) => {
              const selected = idx === activeNodeIndex;
              return (
                <React.Fragment key={node.title}>
                  <button
                    type="button"
                    onClick={() => setActiveNodeIndex(idx)}
                    className={`relative flex w-full max-w-full min-w-0 flex-col justify-between rounded-xl border p-3.5 text-start leading-snug whitespace-normal break-words transition-all active:scale-[0.98] ${
                      selected
                        ? 'border-[#E07A38] bg-[#E07A38]/12 dark:bg-[#E07A38]/15'
                        : 'border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#14171F] hover:border-[#E07A38]/50'
                    }`}
                  >
                    <span className="min-w-0 break-words font-mono text-[10px] uppercase tracking-wider text-[#E07A38]">
                      0{idx + 1} · {node.layer}
                    </span>
                    <span className="mt-2 min-w-0 break-words font-display text-xs sm:text-sm font-bold text-[#0E1015] dark:text-[#F4F3EF]">
                      {node.title}
                    </span>
                    {idx < blueprint.nodes.length - 1 && (
                      <span className="mt-2 inline-flex md:hidden items-center text-[#E07A38]">
                        <ArrowDown className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          {/* Active Node Inspector Strip */}
          {activeNode && (
            <div className="mt-3 flex items-center gap-3 rounded-xl border border-[#E07A38]/35 bg-[#E07A38]/10 px-4 py-3 text-xs sm:text-sm text-[#0E1015] dark:text-[#F4F3EF]">
              <Cpu className="h-4 w-4 shrink-0 text-[#E07A38]" />
              <div>
                <span className="font-mono font-semibold text-[#E07A38]">
                  {activeNode.title}:{' '}
                </span>
                <span>{activeNode.detail}</span>
              </div>
            </div>
          )}
        </div>

        {/* Challenge vs Solution */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#14171F] p-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#E07A38]">
              {t.modals.challengeLabel}
            </div>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#525663] dark:text-[#8E929F]">
              {blueprint.challenge}
            </p>
          </div>

          <div className="rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#14171F] p-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#10B981]">
              {t.modals.solutionLabel}
            </div>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#525663] dark:text-[#8E929F]">
              {blueprint.solution}
            </p>
          </div>
        </div>

        {/* Benchmarks & Stack */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          <div>
            <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#525663] dark:text-[#8E929F]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
              <span>{t.modals.benchmarksLabel}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {blueprint.metrics.map((metric) => (
                <span
                  key={metric}
                  className="rounded-lg border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#10B981]"
                >
                  {metric}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 md:justify-end">
            {architectureProject.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0] dark:bg-[#07080A] px-2.5 py-1 font-mono text-[11px] text-[#0E1015] dark:text-[#F4F3EF]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Footer */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.09] dark:border-white/[0.08] pt-4">
          <div className="flex flex-wrap items-center gap-2.5 max-w-full">
            <button
              type="button"
              onClick={() => openPreview(architectureProject)}
              className="inline-flex max-w-full items-center justify-center gap-2 rounded-xl bg-[#E07A38] hover:bg-[#F08C4B] px-4 py-2.5 text-xs font-semibold leading-snug text-[#07080A] whitespace-normal break-words text-center active:scale-[0.98] transition-all"
            >
              <Monitor className="h-3.5 w-3.5 shrink-0" />
              <span className="min-w-0 break-words">{t.common.viewDemo}</span>
            </button>

            <a
              href={`https://wa.me/967772692608?text=${encodeURIComponent(
                `${t.common.requestDemo}: ${projectCopy.title}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex max-w-full items-center justify-center gap-2 rounded-xl border border-black/[0.12] dark:border-white/[0.12] bg-[#ECE9E0] dark:bg-[#14171F] px-3.5 sm:px-4 py-2.5 text-xs font-medium leading-snug text-[#0E1015] dark:text-[#F4F3EF] hover:border-[#E07A38]/60 whitespace-normal break-words text-center active:scale-[0.98] transition-all"
            >
              <MessageSquare className="h-3.5 w-3.5 shrink-0 text-[#E07A38]" />
              <span className="min-w-0 break-words">{t.common.requestDemo}</span>
            </a>

            {architectureProject.githubUrl && (
              <a
                href={architectureProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex max-w-full items-center justify-center gap-2 rounded-xl border border-black/[0.09] dark:border-white/[0.08] px-3.5 py-2.5 text-xs font-mono leading-snug text-[#525663] dark:text-[#8E929F] hover:text-[#0E1015] dark:hover:text-[#F4F3EF] whitespace-normal break-words text-center transition-colors"
              >
                <Code2 className="h-3.5 w-3.5 shrink-0 text-[#E07A38]" />
                <span className="min-w-0 break-words">GitHub</span>
                <ArrowRight className="h-3 w-3 shrink-0" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={closeArchitecture}
            className="inline-flex max-w-full items-center justify-center rounded-xl border border-black/[0.09] dark:border-white/[0.08] px-4 py-2 text-xs font-medium leading-snug text-[#525663] dark:text-[#8E929F] hover:text-[#0E1015] dark:hover:text-[#F4F3EF] whitespace-normal break-words text-center"
          >
            <span className="min-w-0 break-words">{t.common.close}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArchitectureModal;
