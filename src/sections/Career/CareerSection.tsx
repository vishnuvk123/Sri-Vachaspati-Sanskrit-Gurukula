import React from 'react';
import { motion } from 'motion/react';
import { BookOpenCheck, ExternalLink, Flame, Landmark, PenTool, MapPin, Youtube } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { SITE_CONFIG } from '../../config/siteConfig';
import { CAREER_ROLES } from '../../data/career';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { GurukulaEmblem } from '../../components/GurukulaEmblem/GurukulaEmblem';

const CATEGORY_ICONS = {
  academic: BookOpenCheck,
  institution: Landmark,
  spiritual: Flame,
  literary: PenTool,
};

export const CareerSection: React.FC = () => {
  const { t, pick } = useLanguage();

  return (
    <section id="career" className="relative py-20 sm:py-24 lg:py-28 bg-[#FCFAF5] manuscript-texture">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.career.eyebrow}
          title={t.career.title}
          subtitle={t.career.subtitle}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CAREER_ROLES.map((role, idx) => {
            const Icon = CATEGORY_ICONS[role.category];
            return (
              <motion.article
                key={role.id}
                initial={{ opacity: 0.92, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#C6A15B]/35 bg-[#F5EFDF]/75 p-6 sm:p-8 hover:border-[#C6A15B] hover:bg-[#F5EFDF] transition-colors shadow-sm"
              >
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/60 to-transparent"
                />

                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#281713] text-[#DFC388] border border-[#C6A15B]/45 shadow-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7F5F26]">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {pick(role.location)}
                    </span>
                  </div>

                  <h3 className="font-editorial text-2xl font-semibold text-[#281713] leading-snug">
                    {pick(role.title)}
                  </h3>

                  <p className="mt-1 text-sm font-semibold text-[#7F5F26]">
                    {pick(role.organization)}
                  </p>

                  <p className="mt-4 text-sm sm:text-base text-[#292B28] leading-relaxed">
                    {pick(role.description)}
                  </p>
                </div>

                {role.category === 'institution' && (
                  <div className="mt-6 pt-5 border-t border-[#C6A15B]/30 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <GurukulaEmblem size="md" />
                      <div>
                        <p className="text-xs sm:text-sm text-[#545550] font-medium leading-relaxed">
                          {t.about.gurukulaTitle}
                        </p>
                        <a
                          href={SITE_CONFIG.gurukulaYoutubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7F5F26] hover:text-[#281713] underline underline-offset-4 decoration-[#C6A15B]"
                        >
                          <Youtube className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.about.gurukulaYoutubeButton}</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
