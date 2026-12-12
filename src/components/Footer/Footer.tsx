import React from 'react';
import { MapPin } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { PROFILE_DATA } from '../../data/profile';
import { GoldLotusDivider } from '../Ornament/IndianOrnament';
import { GurukulaEmblem } from '../GurukulaEmblem/GurukulaEmblem';
import { SocialMediaLinks } from '../SocialMediaLinks/SocialMediaLinks';
import { DeveloperCredit } from '../DeveloperCredit/DeveloperCredit';

export const Footer: React.FC = () => {
  const { t, pick } = useLanguage();

  const links = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#education', label: t.nav.education },
    { href: '#career', label: t.nav.career },
    { href: '#works', label: t.nav.works },
    { href: '#theatre', label: t.nav.theatre },
    { href: '#media', label: t.nav.media },
    { href: '#awards', label: t.nav.awards },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <footer className="bg-[#1D0F0C] text-[#F5EFDF] border-t border-[#C6A15B]/30 pb-24 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Identity & Gurukula Emblem */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C6A15B]/75 bg-[#281713] font-editorial text-sm font-semibold text-[#DFC388]">
                {pick(PROFILE_DATA.monogram)}
              </span>
              <div>
                <p className="font-editorial text-xl sm:text-2xl font-semibold text-[#FCFAF5]">
                  {pick(PROFILE_DATA.name)}
                </p>
                <p className="text-xs text-[#C6A15B] tracking-wide">
                  {PROFILE_DATA.roles.map((r) => pick(r)).join(' | ')}
                </p>
              </div>
            </div>

            <p className="text-sm text-[#F5EFDF]/75 leading-relaxed max-w-md">
              {t.footer.archiveNote}
            </p>

            {/* Institutional Crest (Compact Footer Version) */}
            <div className="pt-2 flex items-center gap-3.5">
              <GurukulaEmblem size="sm" />
              <div>
                <p className="font-editorial text-sm sm:text-base font-semibold text-[#DFC388]">
                  {t.footer.emblemCaption}
                </p>
                <div className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#F5EFDF]/75">
                  <MapPin className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
                  <span>{pick(PROFILE_DATA.location)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation & Social Channels */}
          <div className="md:col-span-7 space-y-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A15B] mb-4">
                {t.footer.quickLinks}
              </h3>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2.5 text-sm">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[#F5EFDF]/80 hover:text-[#DFC388] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <SocialMediaLinks variant="dark" showLabels />
          </div>
        </div>

        <GoldLotusDivider className="my-8" light />

        <p className="mb-5 text-center text-xs text-[#F5EFDF]/65 tracking-wide">
          {t.footer.tagline}
        </p>

        <DeveloperCredit />
      </div>
    </footer>
  );
};
