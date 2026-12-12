import React from 'react';

export const GoldLotusDivider: React.FC<{ className?: string; light?: boolean }> = ({
  className = '',
  light = false,
}) => {
  const stroke = light ? '#DFC388' : '#C6A15B';
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#C6A15B]/70" />
      <svg
        width="28"
        height="18"
        viewBox="0 0 28 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M14 2C15.8 5.2 16.5 8.5 14 14C11.5 8.5 12.2 5.2 14 2Z"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <path
          d="M14 14C17.5 11.8 20.5 9.2 22.5 5.5C18.5 6.8 15.8 9.6 14 14Z"
          stroke={stroke}
          strokeWidth="1.1"
        />
        <path
          d="M14 14C10.5 11.8 7.5 9.2 5.5 5.5C9.5 6.8 12.2 9.6 14 14Z"
          stroke={stroke}
          strokeWidth="1.1"
        />
        <circle cx="14" cy="15.5" r="1.1" fill={stroke} />
      </svg>
      <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#C6A15B]/70" />
    </div>
  );
};

export const ManuscriptCorner: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M2 26V6C2 3.79086 3.79086 2 6 2H26" stroke="#C6A15B" strokeWidth="1.1" strokeOpacity="0.65" />
    <path d="M7 22V9C7 7.89543 7.89543 7 9 7H22" stroke="#C6A15B" strokeWidth="0.8" strokeOpacity="0.4" />
    <circle cx="7" cy="7" r="1.4" fill="#C6A15B" fillOpacity="0.7" />
  </svg>
);

export const HeritageMandalaBg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 400 400"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="200" cy="200" r="180" stroke="#C6A15B" strokeWidth="0.6" strokeOpacity="0.22" strokeDasharray="4 6" />
    <circle cx="200" cy="200" r="145" stroke="#C6A15B" strokeWidth="0.8" strokeOpacity="0.18" />
    <circle cx="200" cy="200" r="105" stroke="#C6A15B" strokeWidth="0.6" strokeOpacity="0.24" />
    <polygon
      points="200,32 346,116 346,284 200,368 54,284 54,116"
      stroke="#C6A15B"
      strokeWidth="0.6"
      strokeOpacity="0.16"
    />
    <polygon
      points="200,56 325,128 325,272 200,344 75,272 75,128"
      stroke="#C6A15B"
      strokeWidth="0.5"
      strokeOpacity="0.14"
      transform="rotate(30 200 200)"
    />
  </svg>
);

export const SectionBorderTransition: React.FC<{ variant?: 'light' | 'dark' }> = ({
  variant = 'light',
}) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none flex items-center justify-center w-full overflow-hidden ${
      variant === 'dark' ? 'border-t border-[#C6A15B]/25' : 'border-t border-[#C6A15B]/20'
    }`}
  >
    <div className="relative -mt-2.5 flex items-center gap-2 px-4">
      <span className="h-1.5 w-1.5 rotate-45 bg-[#C6A15B]/70" />
      <span className="h-2.5 w-2.5 rotate-45 border border-[#C6A15B] bg-[#281713]" />
      <span className="h-1.5 w-1.5 rotate-45 bg-[#C6A15B]/70" />
    </div>
  </div>
);

