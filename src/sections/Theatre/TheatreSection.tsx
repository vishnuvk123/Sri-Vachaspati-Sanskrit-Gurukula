import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Clapperboard, Drama, Expand, ExternalLink, Film, Youtube } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { THEATRE_WORKS } from '../../data/theatre';
import type { GalleryItem } from '../../types/portfolio';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { SectionBorderTransition } from '../../components/Ornament/IndianOrnament';
import { ImageLightbox } from '../../components/ImageLightbox/ImageLightbox';

export const TheatreSection: React.FC = () => {
  const { t, pick } = useLanguage();
  const [previewItem, setPreviewItem] = useState<GalleryItem | null>(null);

  const acting = THEATRE_WORKS.filter((w) => w.category === 'acting');
  const directing = THEATRE_WORKS.filter((w) => w.category === 'directing');
  const production = THEATRE_WORKS.filter((w) => w.category === 'production');

  return (
    <section id="theatre" className="relative py-20 sm:py-24 lg:py-28 bg-[#F5EFDF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.theatre.eyebrow}
          title={t.theatre.title}
          subtitle={t.theatre.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Acting Column */}
          <motion.div
            initial={{ opacity: 0.92, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 rounded-2xl border border-[#C6A15B]/40 bg-[#FCFAF5] p-6 sm:p-8 shadow-sm"
          >
            <div className="flex items-center gap-3 pb-4 border-b border-[#C6A15B]/25 mb-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#281713] text-[#DFC388]">
                <Drama className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-editorial text-2xl font-semibold text-[#281713]">
                {t.theatre.actingTitle}
              </h3>
            </div>

            <div className="space-y-4">
              {acting.map((work) => (
                <div
                  key={work.id}
                  className="rounded-xl border border-[#C6A15B]/25 bg-[#F5EFDF]/60 p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-editorial text-xl font-semibold text-[#281713]">
                      {pick(work.title)}
                    </h4>
                    <span className="text-sm font-semibold text-[#7F5F26]">
                      {pick(work.roleOrContext)}
                    </span>
                  </div>
                  {work.credits && (
                    <p className="mt-2 text-xs sm:text-sm text-[#545550]">
                      {pick(work.credits)}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Directing & Short Film Column */}
          <div className="lg:col-span-5 space-y-8">
            <motion.div
              initial={{ opacity: 0.92, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="rounded-2xl border border-[#C6A15B]/40 bg-[#FCFAF5] p-6 sm:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 pb-4 border-b border-[#C6A15B]/25 mb-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#281713] text-[#DFC388]">
                  <Clapperboard className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#281713]">
                  {t.theatre.directingTitle}
                </h3>
              </div>

              <ul className="space-y-3">
                {directing.map((play) => (
                  <li
                    key={play.id}
                    className="flex items-center gap-3 rounded-lg border border-[#C6A15B]/20 bg-[#F5EFDF]/50 px-4 py-3"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#C6A15B] shrink-0" aria-hidden="true" />
                    <span className="font-editorial text-lg font-medium text-[#281713]">
                      {pick(play.title)}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Dwimukha Short Film Production with Poster & YouTube Link */}
            <motion.div
              initial={{ opacity: 0.92, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="rounded-2xl border border-[#C6A15B]/55 bg-[#281713] p-6 sm:p-7 text-[#FCFAF5] shadow-lg"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#C6A15B]/45 bg-[#1D0F0C] text-[#DFC388]">
                  <Film className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-editorial text-xl sm:text-2xl font-semibold">
                  {t.theatre.productionTitle}
                </h3>
              </div>

              {production.map((item) => (
                <div key={item.id} className="space-y-4">
                  {item.posterImage && (
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewItem({
                          id: item.id,
                          category: 'theatre',
                          title: item.title,
                          caption: item.roleOrContext,
                          image: item.posterImage,
                          isPlaceholder: false,
                        })
                      }
                      className="group relative w-full overflow-hidden rounded-xl border border-[#C6A15B]/50 bg-[#1D0F0C] cursor-pointer block"
                    >
                      <img
                        src={item.posterImage}
                        alt={pick(item.title)}
                        loading="lazy"
                        className="w-full aspect-video object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#1D0F0C]/85 text-[#DFC388] border border-[#C6A15B]/50"
                      >
                        <Expand className="h-4 w-4" />
                      </span>
                    </button>
                  )}

                  <div>
                    <p className="font-editorial text-xl sm:text-2xl font-semibold text-[#DFC388]">
                      {pick(item.title)}
                    </p>
                    <p className="mt-1 text-sm text-[#F5EFDF]/85 leading-relaxed">
                      {pick(item.roleOrContext)}
                    </p>
                  </div>

                  {item.videoUrl && (
                    <a
                      href={item.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C6A15B] px-5 py-2.5 text-sm font-semibold text-[#281713] hover:bg-[#DFC388] transition-colors"
                    >
                      <Youtube className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t.theatre.watchFilmButton}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      <div className="mt-20 sm:mt-24 -mb-20 sm:-mb-24 lg:-mb-28">
        <SectionBorderTransition />
      </div>

      <ImageLightbox item={previewItem} onClose={() => setPreviewItem(null)} />
    </section>
  );
};
