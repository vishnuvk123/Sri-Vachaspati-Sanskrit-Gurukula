import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Youtube } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { isConfiguredExternalUrl, SITE_CONFIG } from '../../config/siteConfig';

interface SocialMediaLinksProps {
  variant?: 'dark' | 'light';
  showLabels?: boolean;
  emptyFallback?: React.ReactNode;
}

export const SocialMediaLinks: React.FC<SocialMediaLinksProps> = ({
  variant = 'dark',
  showLabels = false,
  emptyFallback = null,
}) => {
  const { pick } = useLanguage();

  const platforms = [
    {
      id: 'youtube',
      icon: Youtube,
      url: SITE_CONFIG.social.youtube.url,
      label: pick(SITE_CONFIG.social.youtube.label),
    },
    {
      id: 'instagram',
      icon: Instagram,
      url: SITE_CONFIG.social.instagram.url,
      label: pick(SITE_CONFIG.social.instagram.label),
    },
  ].filter((item) => isConfiguredExternalUrl(item.url));

  if (platforms.length === 0) {
    return <>{emptyFallback}</>;
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {platforms.map((platform) => {
        const Icon = platform.icon;
        return (
          <motion.a
            key={platform.id}
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={platform.label}
            whileHover={{ y: -2 }}
            className={`inline-flex items-center gap-2 rounded-full border transition-colors ${
              showLabels ? 'px-4 py-2 text-xs sm:text-sm font-medium' : 'h-10 w-10 justify-center'
            } ${
              variant === 'dark'
                ? 'border-[#C6A15B]/55 bg-[#281713] text-[#DFC388] hover:bg-[#C6A15B] hover:text-[#281713]'
                : 'border-[#C6A15B]/60 bg-[#FCFAF5] text-[#281713] hover:bg-[#281713] hover:text-[#DFC388]'
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            {showLabels && <span>{platform.label}</span>}
          </motion.a>
        );
      })}
    </div>
  );
};
