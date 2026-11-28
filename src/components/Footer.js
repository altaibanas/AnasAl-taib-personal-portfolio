import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUp,
  ArrowUpRight,
  Copy,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useUI } from '../context/UIContext';

const getUtc3Clock = () => {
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
    return new Date(utcMs + 3 * 3600000).toTimeString().slice(0, 8);
  }
};

const Footer = () => {
  const { t, isRTL } = useLanguage();
  const { copyToClipboard } = useUI();
  const currentYear = new Date().getFullYear();
  const [clock, setClock] = useState(getUtc3Clock);

  useEffect(() => {
    const timer = setInterval(() => setClock(getUtc3Clock()), 1000);
    return () => clearInterval(timer);
  }, []);

  const quickLinks = [
    { path: '/', label: t.nav.home },
    { path: '/about', label: t.nav.about },
    { path: '/skills', label: t.nav.skills },
    { path: '/services', label: t.nav.services },
    { path: '/portfolio', label: t.nav.portfolio },
    { path: '/contact', label: t.nav.contact },
  ];

  const services = [
    { name: t.services.items.webDevelopment.title, url: '/services/web-development' },
    { name: t.services.items.uiuxDesign.title, url: '/services/uiux-design' },
    { name: t.services.items.responsiveDesign.title, url: '/services/responsive-design' },
    { name: t.services.items.ecommerce.title, url: '/services/ecommerce' },
    { name: t.services.items.seo.title, url: '/services/seo' },
    { name: t.services.items.maintenance.title, url: '/services/maintenance' },
  ];

  const socialLinks = [
    { name: 'GitHub', url: 'https://github.com/altaibanas' },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/anas-al-taib-ab82b031b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
    },
    { name: 'Telegram', url: 'https://t.me/AnasAl121' },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/anasal_taib?igsh=a2t5amVybWVnaDZ3',
    },
  ];

  return (
    <footer
      dir={isRTL ? 'rtl' : 'ltr'}
      className="relative z-10 border-t border-black/[0.09] dark:border-white/[0.08] bg-[#ECE9E0]/80 dark:bg-[#0E1015]/85 backdrop-blur-md"
    >
      <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-12 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="inline-flex items-center rounded-lg border border-[#E07A38]/40 bg-[#E07A38]/15 px-2 py-1 font-mono text-xs font-semibold text-[#E07A38]">
                {t.nav.monogram}
              </span>
              <span className="font-display text-base font-bold text-[#0E1015] dark:text-[#F4F3EF]">
                {t.nav.brand}
              </span>
            </Link>

            <p className="text-xs sm:text-sm leading-relaxed text-[#525663] dark:text-[#8E929F] max-w-sm">
              {t.footer.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-black/[0.09] dark:border-white/[0.08] bg-[#F6F4EE] dark:bg-[#07080A] px-2.5 py-1 font-mono text-[11px] text-[#525663] dark:text-[#8E929F] hover:text-[#E07A38] hover:border-[#E07A38]/45 transition-colors"
                >
                  <span>{social.name}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#E07A38]">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-xs sm:text-sm text-[#525663] dark:text-[#8E929F] hover:text-[#0E1015] dark:hover:text-[#F4F3EF] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#E07A38]">
              {t.footer.services}
            </h3>
            <ul className="mt-4 space-y-2">
              {services.map((service) => (
                <li key={service.url}>
                  <Link
                    to={service.url}
                    className="text-xs sm:text-sm text-[#525663] dark:text-[#8E929F] hover:text-[#0E1015] dark:hover:text-[#F4F3EF] transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Command Contact & Copy Email */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#E07A38]">
              {t.footer.contactInfo}
            </h3>

            <button
              type="button"
              onClick={() =>
                copyToClipboard(
                  'anasaltaib96@gmail.com',
                  `${t.common.copied}: anasaltaib96@gmail.com`
                )
              }
              className="flex w-full max-w-full items-center justify-between gap-2 rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-[#F6F4EE] dark:bg-[#07080A] px-3 py-2 text-xs font-mono leading-snug text-start text-[#0E1015] dark:text-[#F4F3EF] hover:border-[#E07A38]/55 whitespace-normal active:scale-[0.98] transition-all"
            >
              <span className="min-w-0 break-all">anasaltaib96@gmail.com</span>
              <Copy className="h-3.5 w-3.5 shrink-0 text-[#E07A38]" />
            </button>

            <a
              href="https://wa.me/967772692608"
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="flex w-full max-w-full items-center justify-between gap-2 rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-[#F6F4EE] dark:bg-[#07080A] px-3 py-2 text-xs font-mono leading-snug text-[#0E1015] dark:text-[#F4F3EF] hover:border-[#10B981]/55 whitespace-normal break-words transition-colors"
            >
              <span className="min-w-0 break-words">+967 772 692 608</span>
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
            </a>

            <div className="pt-1 font-mono text-[11px] tabular-nums text-[#525663] dark:text-[#8E929F]">
              {t.footer.liveTimeLabel}: <span className="text-[#10B981]">{clock}</span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-black/[0.09] dark:border-white/[0.08] pt-6">
          <p className="font-mono text-xs text-[#525663] dark:text-[#8E929F]">
            &copy; {currentYear} {t.nav.brand}. {t.footer.copyright}
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={t.footer.backToTop}
            className="inline-flex max-w-full items-center justify-center gap-1.5 rounded-xl border border-black/[0.09] dark:border-white/[0.08] bg-[#F6F4EE] dark:bg-[#07080A] px-3 py-1.5 font-mono text-xs leading-snug text-[#525663] dark:text-[#8E929F] hover:text-[#E07A38] hover:border-[#E07A38]/50 whitespace-normal break-words text-center transition-colors"
          >
            <ArrowUp className="h-3.5 w-3.5 shrink-0" />
            <span className="min-w-0 break-words">{t.footer.backToTop}</span>
          </button>
        </div>
      </div>

      {/* Floating WhatsApp Direct Access */}
      <a
        href="https://wa.me/967772692608"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.footer.whatsappLabel}
        title={t.footer.whatsappLabel}
        className="fixed bottom-4 end-4 z-40 inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl border border-[#10B981]/40 bg-[#0E1015] text-[#10B981] shadow-lg shadow-black/40 hover:bg-[#10B981] hover:text-[#07080A] active:scale-[0.96] transition-all"
      >
        <MessageSquare className="h-5 w-5" />
      </a>
    </footer>
  );
};

export default Footer;
