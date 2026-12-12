import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, BookOpen, Compass } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { PROFILE_DATA } from '../../data/profile';
import { HeritageMandalaBg, ManuscriptCorner } from '../../components/Ornament/IndianOrnament';

export const HeroSection: React.FC = () => {
  const { t, pick } = useLanguage();

  return (
    <section
      id="home"
      className="relative min-h-[640px] lg:min-h-[min(100vh,900px)] flex items-center overflow-hidden bg-[#281713] text-[#FCFAF5] pt-24 pb-14 sm:pt-28 sm:pb-16 border-b border-[#C6A15B]/35"
    >
      {/* Layered Heritage Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_28%,rgba(198,161,91,0.18),transparent_50%),radial-gradient(circle_at_12%_82%,rgba(157,122,56,0.14),transparent_48%)]" />
      <div className="absolute inset-0 heritage-lattice opacity-60" />

      {/* Subtle Rotating Mandala */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 140, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -right-32 -top-24 w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] opacity-55"
      >
        <HeritageMandalaBg className="w-full h-full" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Text Column */}
          <div className="lg:col-span-7 min-w-0 order-2 lg:order-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#C6A15B]/45 bg-[#1D0F0C]/75 px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase text-[#DFC388] mb-5 sm:mb-6"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#C6A15B]" aria-hidden="true" />
              <span>{t.hero.eyebrow}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-editorial text-[2.1rem] sm:text-5xl md:text-6xl xl:text-[4.25rem] font-semibold tracking-tight text-[#FCFAF5] leading-[1.2] break-words"
            >
              {pick(PROFILE_DATA.name)}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-sm sm:text-lg md:text-xl font-medium text-[#DFC388] tracking-wide"
            >
              {PROFILE_DATA.roles.map((role) => pick(role)).join('  |  ')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scaleX: 0.6 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="my-5 sm:my-6 flex items-center justify-center lg:justify-start gap-2.5 origin-left"
              aria-hidden="true"
            >
              <span className="h-1.5 w-1.5 rotate-45 bg-[#C6A15B]" />
              <span className="h-px w-28 bg-gradient-to-r from-[#C6A15B] to-transparent" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="text-[15px] sm:text-lg text-[#F5EFDF]/88 leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              {pick(PROFILE_DATA.heroIntro)}
            </motion.p>

            {/* Editorial Highlights Strip (no family details) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm text-[#DFC388]/90"
            >
              {PROFILE_DATA.stats.slice(0, 3).map((stat, idx) => (
                <div key={idx} className="inline-flex items-baseline gap-2">
                  <span className="font-editorial text-lg sm:text-xl font-semibold text-[#C6A15B]">
                    {pick(stat.value)}
                  </span>
                  <span className="text-[#F5EFDF]/75">{pick(stat.label)}</span>
                </div>
              ))}
            </motion.div>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 sm:gap-4"
            >
              <a
                href="#about"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C6A15B] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#281713] shadow-lg shadow-[#1D0F0C]/45 hover:bg-[#DFC388] transition-colors"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.ctaJourney}</span>
              </a>
              <a
                href="#works"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full border border-[#C6A15B]/65 bg-[#1D0F0C]/55 px-7 py-3.5 text-sm sm:text-base font-medium text-[#FCFAF5] hover:bg-[#C6A15B]/15 hover:border-[#DFC388] transition-colors"
              >
                <BookOpen className="h-4 w-4 text-[#DFC388]" aria-hidden="true" />
                <span>{t.hero.ctaWorks}</span>
              </a>
            </motion.div>
          </div>

          {/* Authentic Portrait Frame with Dedicated Engraved Plaque */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 min-w-0 order-1 lg:order-2 flex justify-center"
          >
            <div className="relative w-60 sm:w-80 md:w-[330px] lg:w-full max-w-[375px]">
              {/* Subtle Radial Gold Aura behind frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-t-[200px] rounded-b-3xl bg-[radial-gradient(circle_at_center,rgba(198,161,91,0.18),transparent_70%)] blur-xl"
              />

              {/* Outer Arch Manuscript Frame */}
              <div className="relative rounded-t-[180px] rounded-b-2xl border border-[#C6A15B]/65 bg-[#1D0F0C]/88 p-3 sm:p-4 shadow-2xl shadow-[#1D0F0C]/75">
                <ManuscriptCorner className="absolute -top-2 -left-2" />
                <ManuscriptCorner className="absolute -top-2 -right-2 rotate-90" />

                <div className="relative overflow-hidden rounded-t-[164px] rounded-b-lg border border-[#C6A15B]/35 aspect-[4/4.3] bg-[#1D0F0C]">
                  <img
                    src={PROFILE_DATA.portraitPath}
                    alt={pick(PROFILE_DATA.portraitAlt)}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                {/* Engraved Nameplate Below Photo (unobstructed photo + crisp contrast) */}
                <div className="mt-3 rounded-lg border border-[#C6A15B]/30 bg-[#281713]/90 px-4 py-2.5 text-center">
                  <p className="font-editorial text-sm sm:text-base font-semibold tracking-wide text-[#DFC388]">
                    {t.hero.portraitCaption}
                  </p>
                  <p className="mt-0.5 text-[11px] tracking-[0.14em] uppercase text-[#F5EFDF]/70">
                    {pick(PROFILE_DATA.location)}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="mt-10 lg:mt-12 flex justify-center"
        >
          <a
            href="#about"
            aria-label={t.hero.scrollDown}
            className="inline-flex flex-col items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#DFC388]/85 hover:text-[#DFC388] transition-colors"
          >
            <span>{t.hero.scrollDown}</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
