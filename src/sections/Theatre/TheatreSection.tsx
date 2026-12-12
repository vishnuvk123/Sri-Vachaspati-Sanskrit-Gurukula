import React from 'react';
import { motion } from 'motion/react';
import { Clapperboard, Drama, Film, Camera } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { THEATRE_WORKS } from '../../data/theatre';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { SectionBorderTransition } from '../../components/Ornament/IndianOrnament';

export const TheatreSection: React.FC = () => {
  const { t, pick } = useLanguage();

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

            {/* Production */}
            <motion.div
              initial={{ opacity: 0.92, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="rounded-2xl border border-[#C6A15B]/50 bg-[#281713] p-6 sm:p-7 text-[#FCFAF5]"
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
                <div key={item.id}>
                  <p className="font-editorial text-xl font-medium text-[#DFC388]">
                    {pick(item.title)}
                  </p>
                  <p className="mt-1 text-sm text-[#F5EFDF]/85">
                    {pick(item.roleOrContext)}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Performance Photograph Placeholder */}
            <div className="rounded-2xl border border-dashed border-[#C6A15B]/60 bg-[#FCFAF5]/80 p-6 text-center">
              <Camera className="mx-auto h-7 w-7 text-[#7F5F26] mb-2" aria-hidden="true" />
              <h4 className="font-editorial text-lg font-semibold text-[#281713]">
                {t.theatre.galleryPlaceholderTitle}
              </h4>
              <p className="mt-1 text-xs sm:text-sm text-[#545550]">
                {t.theatre.galleryPlaceholderText}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20 sm:mt-24 -mb-20 sm:-mb-24 lg:-mb-28">
        <SectionBorderTransition />
      </div>
    </section>
  );
};
