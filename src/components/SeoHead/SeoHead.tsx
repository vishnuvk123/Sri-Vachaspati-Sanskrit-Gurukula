import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../../hooks/useLanguage';
import { PROFILE_DATA } from '../../data/profile';

export const SeoHead: React.FC = () => {
  const { lang, t } = useLanguage();

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Sri Vishwaroopa Acharya',
    alternateName: 'ಶ್ರೀ ವಿಶ್ವರೂಪ ಆಚಾರ್ಯ',
    birthDate: '1993-03-15',
    birthPlace: {
      '@type': 'Place',
      name: 'Ballari, Karnataka, India',
    },
    homeLocation: {
      '@type': 'Place',
      name: 'Ballari, Karnataka, India',
    },
    jobTitle: ['Sanskrit Scholar', 'Poet', 'Author', 'Lecturer'],
    worksFor: {
      '@type': 'EducationalOrganization',
      name: 'Jnanamrutha College, Ballari',
    },
    founder: {
      '@type': 'EducationalOrganization',
      name: 'Sri Vachaspati Sanskrit Gurukula, Ballari',
    },
    alumniOf: [
      {
        '@type': 'EducationalOrganization',
        name: 'Vishwabrahma Sanskrit Vidyapeetha, Udupi',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'SMSP Sanskrit Pathashala',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'Sahyadri College, Kuvempu University, Shivamogga',
      },
    ],
  };

  return (
    <Helmet htmlAttributes={{ lang }}>
      <title>{t.meta.title}</title>
      <meta name="description" content={t.meta.description} />
      <meta property="og:type" content="profile" />
      <meta property="og:title" content={t.meta.title} />
      <meta property="og:description" content={t.meta.description} />
      <meta property="og:image" content={PROFILE_DATA.portraitPath} />
      <meta property="og:locale" content={lang === 'kn' ? 'kn_IN' : 'en_IN'} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={t.meta.title} />
      <meta name="twitter:description" content={t.meta.description} />
      {/* Replace canonical href with the verified production domain before public launch */}
      <link rel="canonical" href="https://example.com/" />
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Helmet>
  );
};
