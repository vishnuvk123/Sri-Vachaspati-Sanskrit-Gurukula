import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookMarked, Expand, Feather, ScrollText, Sparkles } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { PROFILE_DATA } from '../../data/profile';
import {
  POPULAR_STORIES,
  PUBLISHED_BOOKS,
  SANSKRIT_COMPOSITIONS,
} from '../../data/books';
import type { GalleryItem } from '../../types/portfolio';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { GoldLotusDivider, ManuscriptCorner } from '../../components/Ornament/IndianOrnament';
import { ImageLightbox } from '../../components/ImageLightbox/ImageLightbox';

export const LiteraryWorksSection: React.FC = () => {
  const { t, pick } = useLanguage();
  const [previewItem, setPreviewItem] = useState<GalleryItem | null>(null);

  return (
    <section
      id="works"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#281713] text-[#F5EFDF] overflow-hidden border-y border-[#C6A15B]/35"
    >
      <div className="absolute inset-0 heritage-lattice opacity-35" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.works.eyebrow}
          title={t.works.title}
          subtitle={t.works.subtitle}
          light
        />

        {/* Literary Volume Banner */}
        <motion.div
          initial={{ opacity: 0.92, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex items-center justify-center"
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-[#C6A15B]/55 bg-[#1D0F0C]/85 px-6 py-2.5 text-xs sm:text-base font-medium text-[#DFC388] text-center shadow-lg">
            <Sparkles className="h-4 w-4 shrink-0 text-[#C6A15B]" aria-hidden="true" />
            <span>{t.works.summaryBanner}</span>
          </div>
        </motion.div>

        {/* Published Books & Research */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <BookMarked className="h-5 w-5 text-[#C6A15B]" aria-hidden="true" />
            <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#FCFAF5]">
              {t.works.booksHeading}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-9">
            {PUBLISHED_BOOKS.map((book, idx) => (
              <motion.article
                key={book.id}
                initial={{ opacity: 0.92, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                whileHover={{ y: -6 }}
                className="group flex flex-col rounded-r-2xl rounded-l-md border border-[#C6A15B]/40 border-l-[6px] border-l-[#C6A15B] bg-[#1D0F0C]/90 overflow-hidden shadow-xl transition-all hover:border-[#C6A15B]"
              >
                {book.coverImage ? (
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewItem({
                        id: book.id,
                        category: 'literary',
                        title: book.title,
                        caption: book.description,
                        image: book.coverImage,
                        isPlaceholder: false,
                      })
                    }
                    className="relative w-full bg-[#F5EFDF] border-b border-[#C6A15B]/35 overflow-hidden text-left cursor-pointer group/img"
                    aria-label={`${pick(book.title)} — ${t.works.viewCoverButton}`}
                  >
                    <div className="aspect-[4/3] w-full p-2.5 flex items-center justify-center bg-[#F5EFDF]">
                      <img
                        src={book.coverImage}
                        alt={pick(book.title)}
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-300 group-hover/img:scale-[1.03]"
                      />
                    </div>
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#281713]/90 border border-[#C6A15B]/60 px-3 py-1 text-[11px] font-medium text-[#DFC388] shadow">
                      <Expand className="h-3 w-3" aria-hidden="true" />
                      <span>{t.works.viewCoverButton}</span>
                    </span>
                  </button>
                ) : (
                  /* Hardcover Typographic Edition Face (when cover photo is awaited) */
                  <div className="relative min-h-[17rem] bg-gradient-to-br from-[#3D241D] via-[#281713] to-[#1D0F0C] p-6 pl-7 flex flex-col justify-between border-b border-[#C6A15B]/30">
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/45 via-black/15 to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 rounded-lg border border-[#C6A15B]/25"
                    />
                    <ManuscriptCorner className="absolute top-3.5 left-4 opacity-80" />
                    <ManuscriptCorner className="absolute bottom-3.5 right-3.5 rotate-180 opacity-80" />

                    <div className="relative flex flex-wrap items-center justify-between gap-2 text-[9px] sm:text-[10px] uppercase tracking-[0.11em] text-[#DFC388]/85 px-1">
                      <span>{pick(book.status)}</span>
                      <span>{pick(book.genre)}</span>
                    </div>

                    <div className="relative my-auto text-center px-3 py-4">
                      <p className="text-[11px] tracking-[0.15em] uppercase text-[#C6A15B] mb-2">
                        {pick(PROFILE_DATA.honorificName)}
                      </p>
                      <h4 className="font-editorial text-2xl sm:text-[1.75rem] font-semibold text-[#FCFAF5] leading-snug">
                        {pick(book.title)}
                      </h4>
                      <GoldLotusDivider className="my-3" light />
                      <p className="text-xs font-medium tracking-wider text-[#DFC388]">
                        {pick(book.countLabel)}
                      </p>
                    </div>

                    <p className="relative text-center text-[11px] text-[#F5EFDF]/55">
                      {t.works.coverPlaceholderNote}
                    </p>
                  </div>
                )}

                {/* Book Synopsis */}
                <div className="p-6 flex-1 flex flex-col justify-between bg-[#1D0F0C]/70">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] uppercase tracking-[0.13em] text-[#C6A15B] font-semibold">
                        {pick(book.genre)}
                      </span>
                      <span className="text-[11px] text-[#DFC388]/80">
                        {pick(book.countLabel)}
                      </span>
                    </div>
                    <h4 className="font-editorial text-xl sm:text-2xl font-semibold text-[#FCFAF5] mb-2">
                      {pick(book.title)}
                    </h4>
                    <p className="text-sm sm:text-base text-[#F5EFDF]/88 leading-relaxed">
                      {pick(book.description)}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Sanskrit Compositions */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <ScrollText className="h-5 w-5 text-[#C6A15B]" aria-hidden="true" />
            <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#FCFAF5]">
              {t.works.sanskritHeading}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
            {SANSKRIT_COMPOSITIONS.map((item, idx) => {
              const spanClass =
                idx < 3
                  ? 'lg:col-span-2'
                  : idx === 3
                    ? 'lg:col-span-3'
                    : 'sm:col-span-2 lg:col-span-3';
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0.92, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  className={`relative rounded-xl border border-[#C6A15B]/35 bg-[#1D0F0C]/75 p-5 sm:p-6 hover:border-[#C6A15B] transition-colors flex flex-col justify-between ${spanClass}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-block rounded-full border border-[#C6A15B]/45 bg-[#281713] px-3 py-0.5 text-[11px] font-medium tracking-wider text-[#DFC388]">
                        {pick(item.meter)}
                      </span>
                      <span className="font-editorial text-sm font-semibold text-[#C6A15B]/80">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h4 className="font-editorial text-xl font-semibold text-[#FCFAF5]">
                      {pick(item.title)}
                    </h4>
                    <p className="mt-2 text-sm text-[#F5EFDF]/82 leading-relaxed">
                      {pick(item.description)}
                    </p>
                  </div>

                  {item.sampleImage && (
                    <div className="mt-4 pt-4 border-t border-[#C6A15B]/25 flex items-center justify-between gap-3">
                      <img
                        src={item.sampleImage}
                        alt={pick(item.title)}
                        loading="lazy"
                        className="h-14 w-20 rounded border border-[#C6A15B]/45 object-cover shrink-0"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewItem({
                            id: item.id,
                            category: 'literary',
                            title: item.title,
                            caption: item.description,
                            image: item.sampleImage,
                            isPlaceholder: false,
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A15B]/60 bg-[#281713] px-3.5 py-1.5 text-xs font-medium text-[#DFC388] hover:bg-[#C6A15B] hover:text-[#281713] transition-colors cursor-pointer"
                      >
                        <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.works.viewSampleButton}</span>
                      </button>
                    </div>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Popular Short Stories */}
        <div>
          <div className="flex items-center gap-3 mb-7">
            <Feather className="h-5 w-5 text-[#C6A15B]" aria-hidden="true" />
            <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#FCFAF5]">
              {t.works.storiesHeading}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {POPULAR_STORIES.map((story, idx) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0.92, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="rounded-xl border border-[#C6A15B]/35 bg-[#3A221C]/60 px-5 py-5 flex flex-col justify-between hover:border-[#C6A15B] transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#DFC388]">
                    {pick(story.note)}
                  </span>
                  <span className="font-editorial text-sm font-semibold text-[#C6A15B]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h4 className="mt-3 font-editorial text-xl font-semibold text-[#FCFAF5]">
                  {pick(story.title)}
                </h4>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <ImageLightbox item={previewItem} onClose={() => setPreviewItem(null)} />
    </section>
  );
};
