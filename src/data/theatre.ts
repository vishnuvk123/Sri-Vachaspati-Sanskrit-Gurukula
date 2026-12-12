import type { TheatreWork } from '../types/portfolio';

export const THEATRE_WORKS: TheatreWork[] = [
  // Acting
  {
    id: 'shariff',
    title: {
      kn: 'ಶರೀಫ್ (ನಾಟಕ)',
      en: 'Shariff (Drama)',
    },
    category: 'acting',
    roleOrContext: {
      kn: 'ಪಾತ್ರ: ನವಲಗುಂದ ನಾಗಲಿಂಗ ಸ್ವಾಮಿ',
      en: 'Role: Navalagunda Nagalinga Swami',
    },
    credits: {
      kn: 'ರಚನೆ: ನಿಷ್ಠಿ ರುದ್ರಪ್ಪ • ನಿರ್ದೇಶನ: ನೇತಿ ರಘುರಾಮ • ಆಯೋಜನೆ: ಬಸವರಾಜ ಬಿಸಲಹಳ್ಳಿ',
      en: 'Playwright: Nishti Rudrappa • Director: Neti Raghurama • Organised by: Basavaraja Bisalahalli',
    },
    needsVerification: true,
  },
  {
    id: 'partha-sarathya-act',
    title: {
      kn: 'ಪಾರ್ಥ ಸಾರಥ್ಯ (ಕಿರು ನಾಟಕ)',
      en: 'Partha Sarathya (Short Play)',
    },
    category: 'acting',
    roleOrContext: {
      kn: 'ಪಾತ್ರ: ಶ್ರೀ ಕೃಷ್ಣ',
      en: 'Role: Krishna',
    },
  },
  {
    id: 'vidhi-vilasa-act',
    title: {
      kn: 'ವಿಧಿ ವಿಲಾಸ (ಕಿರು ನಾಟಕ)',
      en: 'Vidhi Vilasa (Short Play)',
    },
    category: 'acting',
    roleOrContext: {
      kn: 'ಪಾತ್ರ: ಪರಶುರಾಮ (ಮೂಲ ಪಠ್ಯದಲ್ಲಿ ಪರುಶುರಾಮ)',
      en: 'Role: Parashurama',
    },
  },
  {
    id: 'devi-mahatme-yakshagana',
    title: {
      kn: 'ದೇವಿ ಮಹಾತ್ಮೆ (ಯಕ್ಷಗಾನ ನೃತ್ಯ)',
      en: 'Devi Mahatme (Yakshagana Dance)',
    },
    category: 'acting',
    roleOrContext: {
      kn: 'ಪಾತ್ರ: ದೇವೇಂದ್ರ (ಮೂಲ ಪಠ್ಯದಲ್ಲಿ ದೇವೆಂದ್ರ)',
      en: 'Role: Devendra',
    },
    needsVerification: true,
  },
  {
    id: 'swarajya-sankalpam',
    title: {
      kn: 'ಸ್ವರಾಜ್ಯ ಸಂಕಲ್ಪಂ (ಸಂಸ್ಕೃತ ಕಿರು ನಾಟಕ)',
      en: 'Swarajya Sankalpam (Sanskrit Short Play)',
    },
    category: 'acting',
    roleOrContext: {
      kn: 'ಪಾತ್ರ: ಛತ್ರಪತಿ ಶಿವಾಜಿ',
      en: 'Role: Chhatrapati Shivaji',
    },
  },

  // Directing (for Jnanamrutha College students)
  {
    id: 'dir-partha-sarathya',
    title: {
      kn: 'ಪಾರ್ಥ ಸಾರಥ್ಯ',
      en: 'Partha Sarathya',
    },
    category: 'directing',
    roleOrContext: {
      kn: 'ಜ್ಞಾನಾಮೃತ ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳಿಗಾಗಿ ಕಿರು ನಾಟಕ ನಿರ್ದೇಶನ',
      en: 'Short Play Directed for Jnanamrutha College Students',
    },
  },
  {
    id: 'dir-vidhi-vilasa',
    title: {
      kn: 'ವಿಧಿ ವಿಲಾಸ',
      en: 'Vidhi Vilasa',
    },
    category: 'directing',
    roleOrContext: {
      kn: 'ಜ್ಞಾನಾಮೃತ ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳಿಗಾಗಿ ಕಿರು ನಾಟಕ ನಿರ್ದೇಶನ',
      en: 'Short Play Directed for Jnanamrutha College Students',
    },
  },
  {
    id: 'dir-bhakta-markandeya',
    title: {
      kn: 'ಭಕ್ತ ಮಾರ್ಕಂಡೇಯ',
      en: 'Bhakta Markandeya',
    },
    category: 'directing',
    roleOrContext: {
      kn: 'ಜ್ಞಾನಾಮೃತ ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳಿಗಾಗಿ ಕಿರು ನಾಟಕ ನಿರ್ದೇಶನ',
      en: 'Short Play Directed for Jnanamrutha College Students',
    },
  },
  {
    id: 'dir-bhakta-prahlada',
    title: {
      kn: 'ಭಕ್ತ ಪ್ರಹ್ಲಾದ',
      en: 'Bhakta Prahlada',
    },
    category: 'directing',
    roleOrContext: {
      kn: 'ಜ್ಞಾನಾಮೃತ ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳಿಗಾಗಿ ಕಿರು ನಾಟಕ ನಿರ್ದೇಶನ',
      en: 'Short Play Directed for Jnanamrutha College Students',
    },
  },
  {
    id: 'dir-krishna-sudhama',
    title: {
      kn: 'ಕೃಷ್ಣ ಸುಧಾಮ',
      en: 'Krishna Sudhama',
    },
    category: 'directing',
    roleOrContext: {
      kn: 'ಜ್ಞಾನಾಮೃತ ಕಾಲೇಜು ವಿದ್ಯಾರ್ಥಿಗಳಿಗಾಗಿ ಕಿರು ನಾಟಕ ನಿರ್ದೇಶನ',
      en: 'Short Play Directed for Jnanamrutha College Students',
    },
  },

  // Film Production
  {
    id: 'dwimukha-short-film',
    title: {
      kn: 'ದ್ವಿಮುಖ (ಕಿರು ಚಿತ್ರ)',
      en: 'Dwimukha (Short Film)',
    },
    category: 'production',
    roleOrContext: {
      kn: 'ಕಥೆ, ನಿರ್ದೇಶನ ಮತ್ತು ನಿರ್ಮಾಣ ಕೊಡುಗೆ — ಶ್ರೀ ವಿಶ್ವರೂಪ ಆಚಾರ್ಯ',
      en: 'Story, Direction & Production — Sri Vishwaroopa Acharya',
    },
    posterImage: '/images/dwimukha-poster.jpg',
    videoUrl: 'https://youtu.be/yWK9fTTp5ls?si=EtvXV_E0IvoewP9d',
  },
];
