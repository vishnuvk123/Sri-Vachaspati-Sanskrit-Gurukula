import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { SITE_CONFIG } from '../../config/siteConfig';

export const DeveloperCredit: React.FC = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();
  const { brandName, websiteUrl, phoneDisplay, phoneHref } = SITE_CONFIG.developerCredit;

  return (
    <div className="pt-6 border-t border-[#C6A15B]/25 flex flex-col items-center justify-center gap-2 text-center">
      <p className="text-xs sm:text-sm text-[#F5EFDF]/85">
        {t.footer.copyrightPrefix} {currentYear} {t.footer.copyrightSuffix}
      </p>

      <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[#F5EFDF]/85">
        <span>
          {t.footer.developerLabel}{' '}
          <a
            href={websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#DFC388] hover:text-[#FCFAF5] underline underline-offset-4 decoration-[#C6A15B]/60 hover:decoration-[#DFC388] transition-colors"
          >
            {brandName}
          </a>
        </span>
        <span aria-hidden="true" className="text-[#C6A15B]/75">
          |
        </span>
        <a
          href={phoneHref}
          className="font-medium text-[#DFC388] hover:text-[#FCFAF5] transition-colors whitespace-nowrap"
        >
          {phoneDisplay}
        </a>
      </p>
    </div>
  );
};
