import React from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../../hooks/useLanguage';
import { buildWhatsAppChatUrl } from '../../config/siteConfig';

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.97.57 3.89 1.66 5.53L2.5 22l4.57-1.15a9.98 9.98 0 0 0 4.97 1.32h.01c5.52 0 10.01-4.49 10.01-10.02C22.06 6.49 17.57 2 12.04 2Zm5.82 14.15c-.24.68-1.41 1.31-1.95 1.39-.5.07-1.14.11-1.84-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .39.01.56.01.18 0 .42-.07.66.5.24.59.83 2.03.9 2.18.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.49.22.56.35.07.12.07.72-.17 1.4Z" />
  </svg>
);

export const WhatsAppChatButton: React.FC = () => {
  const { lang, t } = useLanguage();
  const href = buildWhatsAppChatUrl(lang);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40">
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.whatsappWidget.ariaLabel}
        whileHover={{ y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="group relative inline-flex items-center gap-2.5 rounded-full border border-[#C6A15B]/85 bg-[#281713] px-3.5 py-2.5 sm:px-4 sm:py-3 text-[#FCFAF5] shadow-xl shadow-[#1D0F0C]/40 hover:bg-[#3A221C] hover:border-[#DFC388] transition-colors"
      >
        {/* Subtle Attention Pulse */}
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.12, 1], opacity: [0.4, 0, 0.4] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0 rounded-full border border-[#C6A15B]"
        />

        <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#C6A15B] text-[#281713]">
          <WhatsAppIcon className="h-4 w-4" />
        </span>
        <span className="relative text-xs sm:text-sm font-medium tracking-wide text-[#DFC388] group-hover:text-[#FCFAF5] whitespace-nowrap">
          {t.whatsappWidget.label}
        </span>
      </motion.a>
    </div>
  );
};
