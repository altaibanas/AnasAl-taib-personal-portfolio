import React, { useState, useEffect } from 'react';
import { Activity, Crown, Database, Lock, Server, Sparkles } from 'lucide-react';

const ProjectVisual = ({ project, title, isRTL }) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project.image]);

  const cleanSrc = project.image ? `/${project.image.trim()}` : '';

  if (!imgFailed && cleanSrc) {
    return (
      <img
        src={cleanSrc}
        alt={title}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }

  // Bespoke Architectural Visual Preview Fallback for EduExam
  if (project.key === 'eduexam-platform') {
    return (
      <div
        dir={isRTL ? 'rtl' : 'ltr'}
        className="flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#071024] via-[#0B1736] to-[#0E224F] p-3.5 sm:p-5 text-[#F4F3EF] select-none"
      >
        <div className="flex items-center justify-between gap-2 border-b border-blue-400/15 pb-2.5 sm:pb-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-500/20 border border-blue-400/30 text-blue-300">
              <Server className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0">
              <div className="truncate font-mono text-[9.5px] sm:text-[10px] tracking-wider text-blue-300">
                TAFAWWUQ // EDUEXAM CLUSTER
              </div>
              <div className="truncate text-[11px] sm:text-xs font-semibold text-white">
                {isRTL ? 'نظام الاختبارات عالية التزامن' : 'High-Concurrency Exam Engine'}
              </div>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 px-2 sm:px-2.5 py-0.5 font-mono text-[9.5px] sm:text-[10px] text-[#10B981]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
            0% 5XX
          </span>
        </div>

        <div className="my-2 sm:my-3 grid grid-cols-3 gap-1.5 sm:gap-2">
          <div className="min-w-0 rounded-xl border border-blue-300/15 bg-white/[0.04] p-1.5 sm:p-2.5">
            <div className="flex items-center gap-1 text-[8px] sm:text-[10px] font-mono text-blue-300 truncate">
              <Activity className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0" />
              <span className="truncate">CONCURRENCY</span>
            </div>
            <div className="mt-1 font-mono text-[11px] sm:text-base font-bold tabular-nums text-white truncate">
              1,000+ VUs
            </div>
          </div>
          <div className="min-w-0 rounded-xl border border-blue-300/15 bg-white/[0.04] p-1.5 sm:p-2.5">
            <div className="flex items-center gap-1 text-[8px] sm:text-[10px] font-mono text-blue-300 truncate">
              <Database className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0" />
              <span className="truncate">P95 LATENCY</span>
            </div>
            <div className="mt-1 font-mono text-[11px] sm:text-base font-bold tabular-nums text-white truncate">
              ~22 ms
            </div>
          </div>
          <div className="min-w-0 rounded-xl border border-blue-300/15 bg-white/[0.04] p-1.5 sm:p-2.5">
            <div className="flex items-center gap-1 text-[8px] sm:text-[10px] font-mono text-blue-300 truncate">
              <Lock className="h-2.5 w-2.5 sm:h-3 sm:w-3 shrink-0" />
              <span className="truncate">INTEGRITY</span>
            </div>
            <div className="mt-1 font-mono text-[11px] sm:text-base font-bold text-white truncate">
              Zero-Leak
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-blue-400/15 pt-2.5 sm:pt-3 font-mono text-[9.5px] sm:text-[10px] text-blue-200/80">
          <span className="truncate">PostgreSQL Hash-Partitioned · Redis/BullMQ</span>
          <span className="rounded bg-blue-500/20 px-2 py-0.5 text-blue-200 whitespace-nowrap">
            Offline-First Sync
          </span>
        </div>
      </div>
    );
  }

  // Bespoke Architectural Visual Preview Fallback for Diafat Al-Rowqan
  if (project.key === 'diafat-alrowqan') {
    return (
      <div
        dir="rtl"
        className="flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0A1526] via-[#0E1E36] to-[#13294B] p-3.5 sm:p-5 text-[#F4F3EF] select-none"
      >
        <div className="flex items-center justify-between gap-2 border-b border-[#C89B43]/25 pb-2.5 sm:pb-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg bg-[#C89B43]/15 border border-[#C89B43]/40 text-[#E3BA66]">
              <Crown className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </span>
            <div className="min-w-0">
              <div className="truncate font-arabic text-xs sm:text-sm font-bold text-[#E3BA66]">
                ضيافة الروقان الملكية
              </div>
              <div className="truncate font-mono text-[9.5px] sm:text-[10px] tracking-wider text-slate-300">
                VIP SAUDI HOSPITALITY // RTL
              </div>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#C89B43]/40 bg-[#C89B43]/15 px-2.5 py-0.5 font-mono text-[9.5px] sm:text-[10px] text-[#E3BA66]">
            <Sparkles className="h-3 w-3" />
            VIP
          </span>
        </div>

        <div className="my-2 sm:my-3 rounded-xl border border-[#C89B43]/25 bg-black/25 p-2.5 sm:p-3">
          <div className="flex items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-300">
            <span className="truncate">حاسبة باقة المجلس الملكي</span>
            <span className="font-mono text-[9.5px] sm:text-[11px] text-[#E3BA66] whitespace-nowrap">
              LIVE CONFIGURATOR
            </span>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1.5 sm:gap-2 text-center font-arabic text-[10px] sm:text-[11px]">
            <div className="rounded-lg border border-[#C89B43]/45 bg-[#C89B43]/15 px-1.5 py-1.5 text-[#F4F3EF] truncate">
              مجلس VIP
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.04] px-1.5 py-1.5 text-slate-300 truncate">
              قهوة ملكية
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.04] px-1.5 py-1.5 text-slate-300 truncate">
              طواقم ضيافة
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-[#C89B43]/25 pt-2.5 sm:pt-3 text-[10px] sm:text-[11px]">
          <span className="truncate font-mono text-[#E3BA66]">
            WhatsApp Automated Booking
          </span>
          <span className="shrink-0 rounded-md border border-[#C89B43]/40 bg-[#C89B43]/10 px-2 py-0.5 font-mono text-[9.5px] text-[#E3BA66]">
            #0E1E36 × #C89B43
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-[#0E1015] p-6 text-center">
      <div>
        <div className="font-mono text-xs text-[#E07A38]">{project.serial}</div>
        <div className="mt-1 text-sm font-medium text-[#F4F3EF]">{title}</div>
      </div>
    </div>
  );
};

export default ProjectVisual;
