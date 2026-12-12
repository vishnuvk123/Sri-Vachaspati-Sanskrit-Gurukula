import type { BilingualText } from '../types/portfolio';

export interface SocialPlatformConfig {
  url: string;
  label: BilingualText;
}

export interface SiteConfig {
  whatsapp: {
    /** Stored centrally for click-to-chat URL generation; never rendered visibly on screen */
    phoneE164: string;
    prefilledMessage: BilingualText;
  };
  social: {
    youtube: SocialPlatformConfig;
    instagram: SocialPlatformConfig;
  };
  address: {
    institution: BilingualText;
    streetAddress: BilingualText;
    cityStateCountry: BilingualText;
    pinCode: string;
    /** Populate with a verified Google Maps share URL when available */
    googleMapsUrl: string;
    /** Populate with a verified Google Maps embed iframe URL only when available */
    googleMapsEmbedUrl: string;
  };
  gurukulaYoutubeUrl: string;
  dwimukhaYoutubeUrl: string;
  developerCredit: {
    brandName: string;
    websiteUrl: string;
    phoneDisplay: string;
    phoneHref: string;
  };
}

export const SITE_CONFIG: SiteConfig = {
  whatsapp: {
    phoneE164: '+919686260240',
    prefilledMessage: {
      kn: 'Namaste! I would like to know more about Sri Vishwaroopa Acharya and Sri Vachaspati Sanskrit Gurukula.',
      en: 'Namaste! I would like to know more about Sri Vishwaroopa Acharya and Sri Vachaspati Sanskrit Gurukula.',
    },
  },
  social: {
    youtube: {
      url: 'https://www.youtube.com/@VishwaroopaAcharya',
      label: { kn: 'ಯೂಟ್ಯೂಬ್', en: 'YouTube' },
    },
    instagram: {
      // Replace with verified Instagram profile URL (e.g. 'https://www.instagram.com/handle') to display the icon
      url: '',
      label: { kn: 'ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್', en: 'Instagram' },
    },
  },
  address: {
    institution: {
      kn: 'ಶ್ರೀ ವಾಚಸ್ಪತಿ ಸಂಸ್ಕೃತ ಗುರುಕುಲ',
      en: 'Sri Vachaspati Sanskrit Gurukula',
    },
    // Leave empty until the verified street address is supplied (never invent an address)
    streetAddress: {
      kn: '',
      en: '',
    },
    cityStateCountry: {
      kn: 'ಬಳ್ಳಾರಿ, ಕರ್ನಾಟಕ, ಭಾರತ',
      en: 'Ballari, Karnataka, India',
    },
    pinCode: '',
    googleMapsUrl: '',
    googleMapsEmbedUrl: '',
  },
  gurukulaYoutubeUrl: 'https://www.youtube.com/@VishwaroopaAcharya',
  dwimukhaYoutubeUrl: 'https://youtu.be/yWK9fTTp5ls?si=EtvXV_E0IvoewP9d',
  developerCredit: {
    brandName: 'Radhe IT Networks',
    websiteUrl: 'https://www.radheitnetworks.com/',
    phoneDisplay: '+91 83096 74031',
    phoneHref: 'tel:+918309674031',
  },
};

export function isConfiguredExternalUrl(url: string | undefined): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.includes('example.com') || trimmed.includes('PLACEHOLDER')) return false;
  return /^https?:\/\/.+/i.test(trimmed);
}

export function buildWhatsAppChatUrl(lang: 'kn' | 'en'): string {
  const digitsOnly = SITE_CONFIG.whatsapp.phoneE164.replace(/[^\d]/g, '');
  const message = encodeURIComponent(SITE_CONFIG.whatsapp.prefilledMessage[lang]);
  return `https://wa.me/${digitsOnly}?text=${message}`;
}
