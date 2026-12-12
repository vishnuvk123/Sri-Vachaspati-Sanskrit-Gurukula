import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, MapPin, AlertCircle } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { POETRY_ANTHOLOGIES } from '../../data/anthologies';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { SectionBorderTransition } from '../../components/Ornament/IndianOrnament';

export const AnthologiesSection: React.FC = () => {
  const { t, pick } = useLanguage();

  return (
    <section id="anthologies" className="relative py-20 sm:py-24 lg:py-28 bg-[#F5EFDF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.anthologies.eyebrow}
          title={t.anthologies.title}
          subtitle={t.anthologies.subtitle}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {POETRY_ANTHOLOGIES.map((anthology, idx) => (
            <motion.article
              key={anthology.id}
              initial={{ opacity: 0.92, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="rounded-2xl border border-[#C6A15B]/35 bg-[#FCFAF5] p-6 flex flex-col justify-between shadow-sm hover:border-[#C6A15B] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#281713] text-[#DFC388]">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {anthology.needsVerification && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#C6A15B]/50 bg-[#F5EFDF] px-2.5 py-0.5 text-[11px] font-medium text-[#7F5F26]">
                      <AlertCircle className="h-3 w-3" aria-hidden="true" />
                      <span>{t.anthologies.verificationTag}</span>
                    </span>
                  )}
                </div>

                <h3 className="font-editorial text-xl font-semibold text-[#281713] leading-snug">
                  {pick(anthology.title)}
                </h3>

                {anthology.editorOrOrganizer && (
                  <p className="mt-2 text-sm text-[#545550]">
                    {pick(anthology.editorOrOrganizer)}
                  </p>
                )}
              </div>

              {anthology.location && (
                <p className="mt-4 pt-3 border-t border-[#C6A15B]/20 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7F5F26]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{pick(anthology.location)}</span>
                </p>
              )}
            </motion.article>
          ))}
        </div>
      </div>

      <div className="mt-20 sm:mt-24 -mb-20 sm:-mb-24 lg:-mb-28">
        <SectionBorderTransition />
      </div>
    </section>
  );
};
