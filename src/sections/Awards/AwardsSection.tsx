import React from 'react';
import { motion } from 'motion/react';
import { Award, MapPin } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { AWARDS_LIST } from '../../data/awards';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { ManuscriptCorner } from '../../components/Ornament/IndianOrnament';

export const AwardsSection: React.FC = () => {
  const { t, pick } = useLanguage();

  const featuredAwards = AWARDS_LIST.slice(0, 2);
  const otherAwards = AWARDS_LIST.slice(2);

  return (
    <section
      id="awards"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#281713] text-[#F5EFDF] overflow-hidden border-y border-[#C6A15B]/35"
    >
      <div className="absolute inset-0 heritage-lattice opacity-35" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.awards.eyebrow}
          title={t.awards.title}
          subtitle={t.awards.subtitle}
          light
        />

        {/* Featured National & Institutional Honours */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {featuredAwards.map((award, idx) => (
            <motion.article
              key={award.id}
              initial={{ opacity: 0.92, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={{ y: -3 }}
              className="relative rounded-2xl border-2 border-[#C6A15B]/80 bg-gradient-to-br from-[#3D241D] via-[#281713] to-[#1D0F0C] p-6 sm:p-7 shadow-xl"
            >
              <ManuscriptCorner className="absolute top-2.5 left-2.5 opacity-80" />
              <ManuscriptCorner className="absolute bottom-2.5 right-2.5 rotate-180 opacity-80" />

              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C6A15B] bg-[#C6A15B]/15 text-[#DFC388]">
                  <Award className="h-6 w-6" aria-hidden="true" />
                </span>

                <div className="min-w-0 flex-1">
                  <span className="font-editorial text-xs font-bold tracking-[0.18em] text-[#C6A15B]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-1 font-editorial text-2xl sm:text-[1.65rem] font-semibold text-[#FCFAF5] leading-snug">
                    {pick(award.title)}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base text-[#DFC388]">
                    {pick(award.presenter)}
                  </p>
                  {award.location && (
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#F5EFDF]/75">
                      <MapPin className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
                      <span>{pick(award.location)}</span>
                    </p>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Literary, Civic & Cultural Awards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {otherAwards.map((award, idx) => (
            <motion.article
              key={award.id}
              initial={{ opacity: 0.92, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: (idx % 4) * 0.04 }}
              whileHover={{ y: -2 }}
              className="relative rounded-2xl border border-[#C6A15B]/35 bg-[#1D0F0C]/75 p-5 sm:p-6 hover:border-[#C6A15B]/75 transition-colors"
            >
              <ManuscriptCorner className="absolute top-2 right-2 rotate-90 opacity-50" />

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C6A15B]/45 bg-[#281713] text-[#DFC388]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>

                <div className="min-w-0 flex-1">
                  <span className="font-editorial text-xs font-semibold tracking-[0.16em] text-[#C6A15B]">
                    {String(idx + 3).padStart(2, '0')}
                  </span>
                  <h3 className="mt-0.5 font-editorial text-xl font-semibold text-[#FCFAF5] leading-snug">
                    {pick(award.title)}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#DFC388]/90">
                    {pick(award.presenter)}
                  </p>
                  {award.location && (
                    <p className="mt-2 inline-flex items-center gap-1 text-xs text-[#F5EFDF]/70">
                      <MapPin className="h-3 w-3 text-[#C6A15B]" aria-hidden="true" />
                      <span>{pick(award.location)}</span>
                    </p>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
