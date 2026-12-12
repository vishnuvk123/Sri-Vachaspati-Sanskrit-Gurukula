import React from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { isConfiguredExternalUrl, SITE_CONFIG } from '../../config/siteConfig';

export const ContactAddress: React.FC = () => {
  const { t, pick } = useLanguage();
  const { address } = SITE_CONFIG;

  const street = pick(address.streetAddress).trim();
  const hasMapUrl = isConfiguredExternalUrl(address.googleMapsUrl);
  const hasMapEmbed = isConfiguredExternalUrl(address.googleMapsEmbedUrl);

  return (
    <div className="rounded-xl border border-[#C6A15B]/30 bg-[#1D0F0C]/65 p-4 sm:p-5">
      <div className="flex items-start gap-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#C6A15B]/15 text-[#DFC388]">
          <MapPin className="h-5 w-5" aria-hidden="true" />
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wider text-[#C6A15B]">
            {t.contact.addressTitle}
          </p>
          <p className="mt-1 font-editorial text-lg font-semibold text-[#FCFAF5]">
            {pick(address.institution)}
          </p>

          {street ? (
            <p className="mt-1 text-sm text-[#F5EFDF]/90 leading-relaxed">
              {street}
              {address.pinCode ? ` — ${address.pinCode}` : ''}
            </p>
          ) : (
            <p className="mt-1 text-xs sm:text-sm text-[#F5EFDF]/70 italic">
              {t.contact.addressPending}
            </p>
          )}

          <p className="mt-1 text-sm font-medium text-[#DFC388]">
            {pick(address.cityStateCountry)}
          </p>

          <div className="mt-3 pt-3 border-t border-[#C6A15B]/20">
            {hasMapUrl ? (
              <a
                href={address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#DFC388] hover:text-[#FCFAF5] transition-colors"
              >
                <span>{t.contact.mapButton}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <p className="text-xs text-[#F5EFDF]/60">{t.contact.mapPending}</p>
            )}
          </div>

          {hasMapEmbed && (
            <div className="mt-4 overflow-hidden rounded-lg border border-[#C6A15B]/35 aspect-video">
              <iframe
                title={pick(address.institution)}
                src={address.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
