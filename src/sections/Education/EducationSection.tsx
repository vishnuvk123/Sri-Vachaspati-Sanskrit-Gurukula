import React from 'react';
import { motion } from 'motion/react';
import { Award, GraduationCap, MapPin, AlertCircle } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { EDUCATION_MILESTONES } from '../../data/education';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { SectionBorderTransition } from '../../components/Ornament/IndianOrnament';

export const EducationSection: React.FC = () => {
  const { t, pick } = useLanguage();

  return (
    <section id="education" className="relative py-20 sm:py-24 lg:py-28 bg-[#F5EFDF]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.education.eyebrow}
          title={t.education.title}
          subtitle={t.education.subtitle}
        />

        <div className="relative">
          {/* Vertical Gold Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute left-4 sm:left-7 top-4 bottom-4 w-px bg-gradient-to-b from-[#C6A15B] via-[#C6A15B]/55 to-transparent"
          />

          <div className="space-y-7 sm:space-y-8">
            {EDUCATION_MILESTONES.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0.92, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="relative pl-12 sm:pl-20"
              >
                {/* Timeline Node Centered on Spine */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 sm:left-3 top-6 flex h-8 w-8 items-center justify-center rounded-full border-2 transition-transform ${
                    item.isGoldMedal
                      ? 'border-[#C6A15B] bg-[#281713] text-[#DFC388] shadow-lg shadow-[#C6A15B]/35 ring-4 ring-[#C6A15B]/15'
                      : 'border-[#C6A15B] bg-[#FCFAF5] text-[#7F5F26]'
                  }`}
                >
                  {item.isGoldMedal ? (
                    <Award className="h-4 w-4" />
                  ) : (
                    <GraduationCap className="h-4 w-4" />
                  )}
                </span>

                {/* Milestone Card */}
                <div
                  className={`relative overflow-hidden rounded-2xl p-5 sm:p-7 transition-shadow ${
                    item.isGoldMedal
                      ? 'border-2 border-[#C6A15B] bg-gradient-to-br from-[#281713] via-[#2F1B16] to-[#3A221C] text-[#FCFAF5] shadow-xl'
                      : 'border border-[#C6A15B]/35 bg-[#FCFAF5] text-[#292B28] shadow-sm hover:shadow-md hover:border-[#C6A15B]/70'
                  }`}
                >
                  {item.isGoldMedal && (
                    <div
                      aria-hidden="true"
                      className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#9D7A38] via-[#DFC388] to-[#C6A15B]"
                    />
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`font-editorial text-sm font-bold tracking-wider ${
                          item.isGoldMedal ? 'text-[#C6A15B]' : 'text-[#7F5F26]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-3 w-px ${
                          item.isGoldMedal ? 'bg-[#C6A15B]/40' : 'bg-[#C6A15B]/50'
                        }`}
                      />
                      <span
                        className={`text-xs font-semibold uppercase tracking-[0.14em] ${
                          item.isGoldMedal ? 'text-[#DFC388]' : 'text-[#7F5F26]'
                        }`}
                      >
                        {pick(item.stage)}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {item.isGoldMedal && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C6A15B] px-3 py-1 text-xs font-semibold text-[#281713]">
                          <Award className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.education.goldMedalBadge}</span>
                        </span>
                      )}
                      {item.needsVerification && (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                            item.isGoldMedal
                              ? 'border border-[#DFC388]/40 text-[#DFC388]'
                              : 'border border-[#C6A15B]/45 text-[#7F5F26] bg-[#F5EFDF]'
                          }`}
                        >
                          <AlertCircle className="h-3 w-3" aria-hidden="true" />
                          <span>{t.education.verificationNote}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <h3
                    className={`font-editorial text-xl sm:text-2xl font-semibold leading-snug ${
                      item.isGoldMedal ? 'text-[#FCFAF5]' : 'text-[#281713]'
                    }`}
                  >
                    {pick(item.title)}
                  </h3>

                  <div
                    className={`mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium ${
                      item.isGoldMedal ? 'text-[#DFC388]' : 'text-[#545550]'
                    }`}
                  >
                    <span>{pick(item.institution)}</span>
                    <span className="inline-flex items-center gap-1 text-xs opacity-90">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {pick(item.location)}
                    </span>
                  </div>

                  <p
                    className={`mt-3 text-sm sm:text-base leading-relaxed ${
                      item.isGoldMedal ? 'text-[#F5EFDF]/92' : 'text-[#292B28]'
                    }`}
                  >
                    {pick(item.details)}
                  </p>

                  {item.highlight && (
                    <div className="mt-4 rounded-xl border border-[#C6A15B]/50 bg-[#1D0F0C]/65 px-4 py-3 text-xs sm:text-sm font-medium text-[#DFC388]">
                      {pick(item.highlight)}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-20 sm:mt-24 -mb-20 sm:-mb-24 lg:-mb-28">
        <SectionBorderTransition />
      </div>
    </section>
  );
};
