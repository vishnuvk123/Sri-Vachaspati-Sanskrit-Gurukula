import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';

interface GurukulaEmblemProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'w-20 sm:w-24 rounded-lg border border-[#C6A15B]/50',
  md: 'w-28 sm:w-32 rounded-xl border border-[#C6A15B]/55 shadow-sm',
  lg: 'w-56 sm:w-64 rounded-xl border border-[#C6A15B]/60 shadow-md',
};

export const GurukulaEmblem: React.FC<GurukulaEmblemProps> = ({
  size = 'lg',
  className = '',
}) => {
  const { lang } = useLanguage();
  const altText =
    lang === 'kn'
      ? 'ಶ್ರೀ ವಾಚಸ್ಪತಿ ಸಂಸ್ಕೃತ ಗುರುಕುಲ, ಬಳ್ಳಾರಿ ಲಾಂಛನ'
      : 'Emblem of Sri Vachaspati Sanskrit Gurukula, Ballari';

  return (
    <img
      src="/images/vachaspati-gurukula-emblem.jpg"
      alt={altText}
      loading="lazy"
      decoding="async"
      className={`${SIZE_CLASSES[size]} h-auto aspect-[4/3] object-contain bg-[#F5EFDF] select-none shrink-0 ${className}`}
    />
  );
};
