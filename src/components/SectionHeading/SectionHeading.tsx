import React from 'react';
import { motion } from 'motion/react';
import { GoldLotusDivider } from '../Ornament/IndianOrnament';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
}) => {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0.92, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`${isCentered ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-3xl'} mb-12 md:mb-16`}
    >
      <p
        className={`text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase mb-3 ${
          light ? 'text-[#DFC388]' : 'text-[#7F5F26]'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight tracking-tight ${
          light ? 'text-[#FCFAF5]' : 'text-[#281713]'
        }`}
      >
        {title}
      </h2>
      {isCentered ? (
        <GoldLotusDivider className="my-5" light={light} />
      ) : (
        <div className="my-5 flex items-center gap-3" aria-hidden="true">
          <span className="h-px w-14 bg-[#C6A15B]" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#C6A15B]" />
        </div>
      )}
      {subtitle && (
        <p
          className={`text-base sm:text-lg leading-relaxed ${
            light ? 'text-[#F5EFDF]/80' : 'text-[#545550]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
