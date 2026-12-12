import React from 'react';
import { motion } from 'motion/react';
import { Calendar, ExternalLink, MapPin, UserCheck, Users, Youtube } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { SITE_CONFIG } from '../../config/siteConfig';
import { PROFILE_DATA } from '../../data/profile';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { ManuscriptCorner, SectionBorderTransition } from '../../components/Ornament/IndianOrnament';
import { GurukulaEmblem } from '../../components/GurukulaEmblem/GurukulaEmblem';

export const AboutSection: React.FC = () => {
  const { t, pick } = useLanguage();

  const bioFacts = [
    {
      icon: Calendar,
      label: t.about.birthDateLabel,
      value: pick(PROFILE_DATA.birthDate),
    },
    {
      icon: MapPin,
      label: t.about.birthPlaceLabel,
      value: pick(PROFILE_DATA.birthPlace),
    },
    {
      icon: UserCheck,
      label: t.about.fatherLabel,
      value: pick(PROFILE_DATA.father),
    },
    {
      icon: Users,
      label: t.about.motherLabel,
      value: pick(PROFILE_DATA.mother),
    },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-24 lg:py-28 bg-[#FCFAF5] manuscript-texture">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.about.eyebrow}
          title={t.about.title}
          subtitle={t.about.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Editorial Portrait & Verified Personal Facts */}
          <motion.div
            initial={{ opacity: 0.92, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-[#C6A15B]/40 bg-[#F5EFDF] p-6 sm:p-8 shadow-sm">
              <ManuscriptCorner className="absolute top-2 left-2" />
              <ManuscriptCorner className="absolute bottom-2 right-2 rotate-180" />

              <div className="flex items-center gap-4 pb-6 border-b border-[#C6A15B]/30">
                <img
                  src={PROFILE_DATA.portraitPath}
                  alt={pick(PROFILE_DATA.portraitAlt)}
                  loading="lazy"
                  className="h-20 w-20 rounded-full object-cover object-top border-2 border-[#C6A15B]"
                />
                <div>
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7F5F26] mb-1">
                    {t.about.heritageBadge}
                  </span>
                  <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#281713]">
                    {pick(PROFILE_DATA.name)}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#545550]">
                    {pick(PROFILE_DATA.location)}
                  </p>
                </div>
              </div>

              <dl className="mt-6 space-y-4">
                {bioFacts.map((fact) => {
                  const Icon = fact.icon;
                  return (
                    <div key={fact.label} className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#281713] text-[#DFC388]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-[#7F5F26]">
                          {fact.label}
                        </dt>
                        <dd className="mt-0.5 text-sm sm:text-base font-medium text-[#281713]">
                          {fact.value}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>
          </motion.div>

          {/* Right Column: Biographical Narrative + Key Figures */}
          <motion.div
            initial={{ opacity: 0.92, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="font-editorial text-xl sm:text-2xl font-medium leading-relaxed text-[#281713] border-l-2 border-[#C6A15B] pl-5">
              {pick(PROFILE_DATA.biographyLead)}
            </p>

            <div className="space-y-4 text-base sm:text-[1.0625rem] text-[#292B28] leading-relaxed">
              {PROFILE_DATA.biographyParagraphs.map((paragraph, idx) => (
                <p key={idx}>{pick(paragraph)}</p>
              ))}
            </div>

            {/* Highlight Metrics */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {PROFILE_DATA.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#C6A15B]/35 bg-[#F5EFDF]/75 p-4 text-center"
                >
                  <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#281713]">
                    {pick(stat.value)}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#545550] leading-snug">
                    {pick(stat.label)}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Founder & Sri Vachaspati Sanskrit Gurukula Crest Showcase */}
        <motion.div
          initial={{ opacity: 0.92, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55 }}
          className="mt-14 sm:mt-16 rounded-2xl border border-[#C6A15B]/45 bg-gradient-to-br from-[#F5EFDF] via-[#F5EFDF]/85 to-[#FCFAF5] p-6 sm:p-8 lg:p-10 shadow-sm"
        >
          <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-10">
            <div className="flex items-center justify-center rounded-2xl border border-[#C6A15B]/35 bg-[#FCFAF5] p-2.5 sm:p-3 shrink-0 shadow-sm">
              <GurukulaEmblem size="lg" />
            </div>
            <div className="text-center md:text-left">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#7F5F26] mb-2">
                {t.about.gurukulaSubtitle}
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#281713]">
                {t.about.gurukulaTitle}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#292B28] leading-relaxed max-w-2xl">
                {t.about.gurukulaNote}
              </p>
              <div className="mt-4">
                <a
                  href={SITE_CONFIG.gurukulaYoutubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/75 bg-[#281713] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#DFC388] hover:bg-[#3A221C] hover:text-[#FCFAF5] transition-colors"
                >
                  <Youtube className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                  <span>{t.about.gurukulaYoutubeButton}</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <div className="mt-20 sm:mt-24 -mb-20 sm:-mb-24 lg:-mb-28">
        <SectionBorderTransition />
      </div>
    </section>
  );
};
