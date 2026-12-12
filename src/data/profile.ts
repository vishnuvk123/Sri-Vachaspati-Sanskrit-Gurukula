import type { BilingualText } from '../types/portfolio';

export interface ProfileData {
  name: BilingualText;
  honorificName: BilingualText;
  monogram: BilingualText;
  roles: BilingualText[];
  location: BilingualText;
  heroIntro: BilingualText;
  birthDate: BilingualText;
  birthPlace: BilingualText;
  father: BilingualText;
  mother: BilingualText;
  biographyLead: BilingualText;
  biographyParagraphs: BilingualText[];
  portraitPath: string;
  portraitAlt: BilingualText;
  gurukulaEmblemPath: string;
  gurukulaEmblemAlt: BilingualText;
  stats: {
    value: BilingualText;
    label: BilingualText;
  }[];
}

export const PROFILE_DATA: ProfileData = {
  name: {
    kn: 'ಶ್ರೀ ವಿಶ್ವರೂಪ ಆಚಾರ್ಯ',
    en: 'Sri Vishwaroopa Acharya',
  },
  honorificName: {
    kn: 'ವಿಶ್ವರೂಪ ಆಚಾರ್ಯ',
    en: 'Vishwaroopa Acharya',
  },
  monogram: {
    kn: 'ವಿ ಆ',
    en: 'VA',
  },
  roles: [
    { kn: 'ಸಂಸ್ಕೃತ ವಿದ್ವಾಂಸ', en: 'Sanskrit Scholar' },
    { kn: 'ಕವಿ', en: 'Poet' },
    { kn: 'ಸಾಹಿತಿ', en: 'Author' },
    { kn: 'ಉಪನ್ಯಾಸಕ', en: 'Lecturer' },
  ],
  location: {
    kn: 'ಬಳ್ಳಾರಿ, ಕರ್ನಾಟಕ, ಭಾರತ',
    en: 'Ballari, Karnataka, India',
  },
  heroIntro: {
    kn: 'ಸಂಸ್ಕೃತ ಪಾಂಡಿತ್ಯ, ಕನ್ನಡ ಸಾಹಿತ್ಯ ರಚನೆ, ಬೋಧನೆ, ರಂಗಭೂಮಿ ಮತ್ತು ಭಾರತೀಯ ಸಾಂಸ್ಕೃತಿಕ ಪರಂಪರೆಯ ಪೋಷಣೆಯಲ್ಲಿ ನಿರತರಾಗಿರುವ ಬಳ್ಳಾರಿಯ ಪ್ರತಿಭಾನ್ವಿತ ವಿದ್ವಾಂಸರು ಹಾಗೂ ಲೇಖಕರು.',
    en: 'A distinguished literary personality from Ballari whose journey reflects a deep passion for Sanskrit, literature, education, creative expression and Indian cultural heritage.',
  },
  birthDate: {
    kn: '15 ಮಾರ್ಚ್ 1993',
    en: '15 March 1993',
  },
  birthPlace: {
    kn: 'ಬಳ್ಳಾರಿ, ಕರ್ನಾಟಕ',
    en: 'Ballari, Karnataka',
  },
  father: {
    kn: 'ದಿವಂಗತ ಪುರೋಹಿತ ಮೌನೇಶ್ವರ ಆಚಾರ್ಯ',
    en: 'Late Mauneshwara Acharya (Priest)',
  },
  mother: {
    kn: 'ಶ್ರೀಮತಿ ರಾಜೇಶ್ವರಿ',
    en: 'Rajeshwari',
  },
  biographyLead: {
    kn: 'ಬಳ್ಳಾರಿಯ ಹೆಮ್ಮೆಯ ಸಾಧಕ, ಸಂಸ್ಕೃತ ವಿದ್ವಾಂಸ, ಕವಿ, ನಾಟಕಕಾರ ಹಾಗೂ ಪುರೋಹಿತರಾದ ಶ್ರೀ ವಿಶ್ವರೂಪ ಆಚಾರ್ಯ ಅವರ ಜೀವನ ಪಯಣವು ಶಾಸ್ತ್ರಾಧ್ಯಯನ ಮತ್ತು ಸೃಜನಶೀಲ ಸಾಹಿತ್ಯದ ಅಪೂರ್ವ ಸಂಗಮವಾಗಿದೆ.',
    en: 'Sri Vishwaroopa Acharya of Ballari is a Sanskrit scholar, lecturer, poet, playwright, and priest whose life journey weaves classical Vedic scholarship together with contemporary Kannada literary expression.',
  },
  biographyParagraphs: [
    {
      kn: '1993ರ ಮಾರ್ಚ್ 15ರಂದು ಬಳ್ಳಾರಿಯಲ್ಲಿ ಜನಿಸಿದ ಇವರು ದಿವಂಗತ ಪುರೋಹಿತ ಮೌನೇಶ್ವರ ಆಚಾರ್ಯ ಮತ್ತು ಶ್ರೀಮತಿ ರಾಜೇಶ್ವರಿ ದಂಪತಿಯ ಪುತ್ರರು. ತಂದೆಯವರಿಂದ ಬಂದ ಧಾರ್ಮಿಕ ಸಂಸ್ಕಾರ ಮತ್ತು ಶಾಸ್ತ್ರೀಯ ಪರಂಪರೆಯೊಂದಿಗೆ ಬಾಲ್ಯದಿಂದಲೇ ಸಂಸ್ಕೃತ ಮತ್ತು ಸಾಹಿತ್ಯದತ್ತ ಆಳವಾದ ಒಲವು ಬೆಳೆಸಿಕೊಂಡರು.',
      en: 'Born on 15 March 1993 in Ballari to the late priest Mauneshwara Acharya and Rajeshwari, he grew up steeped in traditional values and cultivated an enduring devotion to Sanskrit learning and Kannada letters.',
    },
    {
      kn: 'ಉಡುಪಿಯ ವಿಶ್ವಬ್ರಾಹ್ಮಣ ಸಂಸ್ಕೃತ ವಿದ್ಯಾಪೀಠದಲ್ಲಿ 5 ವರ್ಷಗಳ ಕಾಲ ಸಂಸ್ಕೃತ ಹಾಗೂ ಋಗ್ವೇದ ಅಧ್ಯಯನ ನಡೆಸಿ, ಅಲಂಕಾರ ಶಾಸ್ತ್ರದಲ್ಲಿ ಬಿ.ಎ. ಹಾಗೂ ದರ್ಶನ ಶಾಸ್ತ್ರದಲ್ಲಿ ಚಿನ್ನದ ಪದಕದೊಂದಿಗೆ ಎಂ.ಎ. ಪದವಿ ಪಡೆದಿದ್ದಾರೆ. ಪ್ರಸ್ತುತ ಬಳ್ಳಾರಿಯ ಜ್ಞಾನಾಮೃತ ಕಾಲೇಜಿನಲ್ಲಿ ಸಂಸ್ಕೃತ ಉಪನ್ಯಾಸಕರಾಗಿ ಸೇವೆ ಸಲ್ಲಿಸುವುದರ ಜೊತೆಗೆ ‘ಶ್ರೀ ವಾಚಸ್ಪತಿ ಸಂಸ್ಕೃತ ಗುರುಕುಲ’ವನ್ನು ಸ್ಥಾಪಿಸಿ ಸಂಸ್ಕೃತ ಶಿಕ್ಷಣವನ್ನು ಪ್ರಸಾರ ಮಾಡುತ್ತಿದ್ದಾರೆ.',
      en: 'Following five years of intensive Sanskrit and Rigveda study at Vishwabrahma Sanskrit Vidyapeetha in Udupi, he earned a B.A. in Alankara Shastra and an M.A. in Darshana Shastra with First Class honours and a Governor-presented Gold Medal. Today, he serves as a Sanskrit Lecturer at Jnanamrutha College, Ballari, performs priestly duties, and nurtures traditional learning as the founder of Sri Vachaspati Sanskrit Gurukula.',
    },
    {
      kn: '20ಕ್ಕೂ ಹೆಚ್ಚು ಕಥೆಗಳು, ನೂರಾರು ಕವನಗಳು, ಅನುಷ್ಟುಪ್ ಛಂದಸ್ಸಿನ ಸಂಸ್ಕೃತ ಶ್ಲೋಕಗಳು, ನಾಟಕ ಅಭಿನಯ ಮತ್ತು ನಿರ್ದೇಶನ ಹಾಗೂ ಆಕಾಶವಾಣಿ-ದೂರದರ್ಶನ ಕಾರ್ಯಕ್ರಮಗಳ ಮೂಲಕ ನಾಡಿನಾದ್ಯಂತ ಸಾಂಸ್ಕೃತಿಕ ಮತ್ತು ಸಾಹಿತ್ಯಿಕ ವಲಯದಲ್ಲಿ ಗುರುತಿಸಿಕೊಂಡಿದ್ದಾರೆ.',
      en: 'With over twenty short stories, hundreds of poems, Sanskrit hymns in Anushtup meter, stage acting and direction, and radio and television appearances, he continues to inspire students, readers, and cultural audiences across Karnataka.',
    },
  ],
  portraitPath: '/images/vishwaroopa-acharya-portrait.jpg',
  portraitAlt: {
    kn: 'ಶ್ರೀ ವಿಶ್ವರೂಪ ಆಚಾರ್ಯ ಅವರ ಭಾವಚಿತ್ರ',
    en: 'Portrait of Sri Vishwaroopa Acharya',
  },
  gurukulaEmblemPath: '/images/vachaspati-gurukula-emblem.jpg',
  gurukulaEmblemAlt: {
    kn: 'ಶ್ರೀ ವಾಚಸ್ಪತಿ ಸಂಸ್ಕೃತ ಗುರುಕುಲ, ಬಳ್ಳಾರಿ ಲಾಂಛನ',
    en: 'Emblem of Sri Vachaspati Sanskrit Gurukula, Ballari',
  },
  stats: [
    {
      value: { kn: '20+', en: '20+' },
      label: { kn: 'ರಚಿತ ಕಥೆಗಳು', en: 'Short Stories Written' },
    },
    {
      value: { kn: '100+', en: '100+' },
      label: { kn: 'ರಚಿತ ಕವನಗಳು', en: 'Poems Composed' },
    },
    {
      value: { kn: '10', en: '10' },
      label: { kn: 'ಪ್ರಶಸ್ತಿ ಮತ್ತು ಸನ್ಮಾನಗಳು', en: 'Awards & Honours' },
    },
    {
      value: { kn: '5', en: '5' },
      label: { kn: 'ಸಂಸ್ಕೃತ ಸ್ತೋತ್ರ ಕೃತಿಗಳು', en: 'Sanskrit Compositions' },
    },
  ],
};
