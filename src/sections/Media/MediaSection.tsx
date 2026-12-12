import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Expand, Mic2, Newspaper, Radio, Tv, MapPin } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import {
  LITERARY_EVENTS,
  MEDIA_BROADCASTS,
  NEWSPAPER_APPEARANCES,
} from '../../data/media';
import type { GalleryItem } from '../../types/portfolio';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { ImageLightbox } from '../../components/ImageLightbox/ImageLightbox';

export const MediaSection: React.FC = () => {
  const { t, pick } = useLanguage();
  const [previewItem, setPreviewItem] = useState<GalleryItem | null>(null);

  const openShibiraFeature = () => {
    setPreviewItem({
      id: 'vasantha-samskrita-shibira-2026',
      category: 'media',
      title: {
        kn: 'ವಸಂತ ಸಂಸ್ಕೃತ ಶಿಬಿರ 2026 — ಪತ್ರಿಕಾ ವರದಿ',
        en: 'Vasantha Samskrita Shibira 2026 — Press Feature',
      },
      caption: {
        kn: 'ಶ್ರೀ ವಾಚಸ್ಪತಿ ಸಂಸ್ಕೃತ ಗುರುಕುಲ, ಸಂಸ್ಕೃತ ಭಾರತಿ ಮತ್ತು ವಿಶ್ವ ಬ್ರಾಹ್ಮಣ ವೈದಿಕ ಪ್ರತಿಷ್ಠಾನ ಟ್ರಸ್ಟ್ ಸಹಯೋಗದ ವಸಂತ ಸಂಸ್ಕೃತ ಶಿಬಿರ 2026.',
        en: 'Press report on Vasantha Samskrita Shibira 2026 co-organised with Sri Vachaspati Sanskrit Gurukula, Ballari.',
      },
      image: '/images/vasantha-samskrita-shibira-2026.jpg',
      isPlaceholder: false,
    });
  };

  return (
    <section id="media" className="relative py-20 sm:py-24 lg:py-28 bg-[#FCFAF5] manuscript-texture">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.media.eyebrow}
          title={t.media.title}
          subtitle={t.media.subtitle}
        />

        {/* Radio & TV Broadcasts */}
        <div className="mb-14">
          <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#281713] mb-6 flex items-center gap-3">
            <Radio className="h-5 w-5 text-[#7F5F26]" aria-hidden="true" />
            <span>{t.media.broadcastTitle}</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MEDIA_BROADCASTS.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0.92, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className="rounded-2xl border border-[#C6A15B]/40 bg-[#F5EFDF]/75 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#281713] text-[#DFC388]">
                      {item.medium === 'radio' ? (
                        <Radio className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Tv className="h-5 w-5" aria-hidden="true" />
                      )}
                    </span>
                    {item.year && (
                      <span className="rounded-full border border-[#C6A15B]/55 px-3 py-0.5 text-xs font-semibold text-[#7F5F26]">
                        {item.year}
                      </span>
                    )}
                  </div>

                  <h4 className="font-editorial text-xl font-semibold text-[#281713]">
                    {pick(item.outlet)}
                  </h4>
                  <p className="mt-2 text-sm text-[#292B28] leading-relaxed">
                    {pick(item.description)}
                  </p>
                </div>

                <p className="mt-4 pt-3 border-t border-[#C6A15B]/25 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7F5F26]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{pick(item.location)}</span>
                </p>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Literary Gatherings & Newspaper Appearances */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Literary Events */}
          <div className="lg:col-span-8 flex flex-col">
            <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#281713] mb-6 flex items-center gap-3">
              <Mic2 className="h-5 w-5 text-[#7F5F26]" aria-hidden="true" />
              <span>{t.media.eventsTitle}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1">
              {LITERARY_EVENTS.map((ev, idx) => (
                <motion.div
                  key={ev.id}
                  initial={{ opacity: 0.92, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.4, delay: (idx % 6) * 0.04 }}
                  className="rounded-xl border border-[#C6A15B]/30 bg-[#F5EFDF]/50 p-4 flex flex-col justify-between hover:border-[#C6A15B] transition-colors"
                >
                  <div>
                    <h4 className="font-editorial text-lg font-semibold text-[#281713] leading-snug">
                      {pick(ev.title)}
                    </h4>
                    {ev.organizerOrContext && (
                      <p className="mt-1 text-xs sm:text-sm text-[#545550]">
                        {pick(ev.organizerOrContext)}
                      </p>
                    )}
                  </div>
                  <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#7F5F26]">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    <span>{pick(ev.location)}</span>
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Newspapers & Periodicals + Vasantha Samskrita Shibira 2026 Feature */}
          <div className="lg:col-span-4 flex flex-col">
            <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#281713] mb-6 flex items-center gap-3">
              <Newspaper className="h-5 w-5 text-[#7F5F26]" aria-hidden="true" />
              <span>{t.media.pressTitle}</span>
            </h3>

            <div className="rounded-2xl border border-[#C6A15B]/40 bg-[#F5EFDF] p-6 flex-1 flex flex-col justify-between gap-6">
              <div>
                <ul className="divide-y divide-[#C6A15B]/25">
                  {NEWSPAPER_APPEARANCES.map((paper) => (
                    <li
                      key={paper.id}
                      className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                    >
                      <span className="font-editorial text-lg font-medium text-[#281713]">
                        {pick(paper.name)}
                      </span>
                      {paper.location && (
                        <span className="text-xs font-semibold text-[#7F5F26] shrink-0">
                          {pick(paper.location)}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 pt-3 border-t border-[#C6A15B]/30 text-xs text-[#545550] leading-relaxed">
                  {t.media.pressNote}
                </p>
              </div>

              {/* Press Clipping: Vasantha Samskrita Shibira 2026 */}
              <button
                type="button"
                onClick={openShibiraFeature}
                className="group text-left rounded-xl border border-[#C6A15B]/50 bg-[#FCFAF5] p-3 hover:border-[#281713] transition-colors cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-lg border border-[#C6A15B]/35 aspect-[4/3] bg-white mb-3">
                  <img
                    src="/images/vasantha-samskrita-shibira-2026.jpg"
                    alt={t.media.shibiraFeatureTitle}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#281713]/85 text-[#DFC388]"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>
                <p className="font-editorial text-base font-semibold text-[#281713]">
                  {t.media.shibiraFeatureTitle}
                </p>
                <p className="mt-1 text-xs text-[#545550] leading-relaxed">
                  {t.media.shibiraFeatureText}
                </p>
              </button>
            </div>
          </div>
        </div>
      </div>

      <ImageLightbox item={previewItem} onClose={() => setPreviewItem(null)} />
    </section>
  );
};
