import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Camera, Expand } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { GALLERY_ITEMS } from '../../data/gallery';
import type { GalleryCategory, GalleryItem } from '../../types/portfolio';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { SectionBorderTransition } from '../../components/Ornament/IndianOrnament';
import { ImageLightbox } from '../../components/ImageLightbox/ImageLightbox';

const CATEGORY_ORDER: GalleryCategory[] = [
  'all',
  'portraits',
  'academic',
  'awards',
  'literary',
  'theatre',
  'media',
  'cultural',
];

export const GallerySection: React.FC = () => {
  const { t, pick } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="gallery" className="relative py-20 sm:py-24 lg:py-28 bg-[#FCFAF5] manuscript-texture">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.gallery.eyebrow}
          title={t.gallery.title}
          subtitle={t.gallery.subtitle}
        />

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label={t.gallery.title}
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          {CATEGORY_ORDER.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[40px] rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#281713] text-[#DFC388] border border-[#281713] shadow-sm'
                    : 'bg-[#F5EFDF] text-[#281713] border border-[#C6A15B]/45 hover:border-[#C6A15B]'
                }`}
              >
                {t.gallery.categories[cat]}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              initial={{ opacity: 0.92, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="group text-left rounded-2xl border border-[#C6A15B]/35 bg-[#F5EFDF]/70 overflow-hidden hover:border-[#C6A15B] transition-all cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#281713]">
                {item.image && !item.isPlaceholder ? (
                  <img
                    src={item.image}
                    alt={pick(item.title)}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#281713] via-[#3A221C] to-[#1D0F0C] text-[#F5EFDF]">
                    <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#C6A15B]/50 text-[#DFC388]">
                      <Camera className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.18em] text-[#C6A15B]">
                      {t.gallery.placeholderBadge}
                    </span>
                  </div>
                )}

                <span className="absolute top-3 left-3 rounded-full bg-[#1D0F0C]/85 border border-[#C6A15B]/45 px-3 py-1 text-[11px] font-medium text-[#DFC388]">
                  {t.gallery.categories[item.category]}
                </span>

                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#1D0F0C]/80 text-[#FCFAF5] opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-editorial text-lg sm:text-xl font-semibold text-[#281713] leading-snug">
                    {pick(item.title)}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#545550] leading-relaxed">
                    {pick(item.caption)}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="mt-20 sm:mt-24 -mb-20 sm:-mb-24 lg:-mb-28">
        <SectionBorderTransition />
      </div>

      <ImageLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </section>
  );
};
