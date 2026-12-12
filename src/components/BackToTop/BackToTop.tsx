import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

export const BackToTop: React.FC = () => {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.22 }}
          aria-label={t.footer.backToTop}
          title={t.footer.backToTop}
          className="fixed bottom-[4.75rem] right-4 sm:bottom-[5.25rem] sm:right-5 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C6A15B]/70 bg-[#281713]/95 text-[#DFC388] shadow-lg shadow-[#1D0F0C]/30 backdrop-blur-sm hover:bg-[#C6A15B] hover:text-[#281713] transition-colors cursor-pointer"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
