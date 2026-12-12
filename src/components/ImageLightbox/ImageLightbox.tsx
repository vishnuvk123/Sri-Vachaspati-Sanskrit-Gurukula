import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Camera } from 'lucide-react';
import type { GalleryItem } from '../../types/portfolio';
import { useLanguage } from '../../hooks/useLanguage';

interface ImageLightboxProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({ item, onClose }) => {
  const { pick, t } = useLanguage();

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={pick(item.title)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1D0F0C]/88 p-4 sm:p-8 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-[#C6A15B]/45 bg-[#FCFAF5] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={t.gallery.closeLightbox}
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#281713]/90 text-[#F5EFDF] hover:bg-[#C6A15B] hover:text-[#281713] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="bg-[#281713]/5 flex items-center justify-center max-h-[65vh] overflow-hidden">
              {item.image && !item.isPlaceholder ? (
                <img
                  src={item.image}
                  alt={pick(item.title)}
                  className="max-h-[65vh] w-auto object-contain"
                />
              ) : (
                <div className="flex flex-col items-center justify-center py-20 px-6 text-center bg-gradient-to-br from-[#281713] to-[#3A221C] w-full text-[#F5EFDF]">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#C6A15B]/50 bg-[#1D0F0C]/60 text-[#DFC388]">
                    <Camera className="h-7 w-7" />
                  </div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#C6A15B] mb-2">
                    {t.gallery.placeholderBadge}
                  </p>
                  <p className="font-editorial text-2xl text-[#FCFAF5] max-w-md">
                    {pick(item.title)}
                  </p>
                </div>
              )}
            </div>

            <div className="p-6 sm:p-7 border-t border-[#C6A15B]/25">
              <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#281713]">
                {pick(item.title)}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#545550] leading-relaxed">
                {pick(item.caption)}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
