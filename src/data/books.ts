import type { BookItem, SanskritComposition, ShortStoryItem } from '../types/portfolio';

export const PUBLISHED_BOOKS: BookItem[] = [
  {
    id: 'nigooda-alegalu',
    title: {
      kn: 'ನಿಗೂಢ ಅಲೆಗಳು',
      en: 'Nigooda Alegalu',
    },
    genre: {
      kn: 'ಕಥಾ ಸಂಕಲನ',
      en: 'Short Story Collection',
    },
    countLabel: {
      kn: '20 ಕಥೆಗಳ ಸಂಗ್ರಹ',
      en: 'Collection of 20 Stories',
    },
    description: {
      kn: 'ಮಾನವೀಯ ಸಂವೇದನೆಗಳು, ಬದುಕಿನ ಸೂಕ್ಷ್ಮ ಒಳನೋಟಗಳು ಮತ್ತು ಕಥನ ಕೌಶಲ್ಯವನ್ನು ಒಳಗೊಂಡಿರುವ 20 ಪ್ರಕಟಿತ ಕನ್ನಡ ಕಥೆಗಳ ಸಂಕಲನ.',
      en: 'A published anthology of twenty Kannada short stories exploring human sensibilities, nuanced reflections on life, and vivid storytelling.',
    },
    status: {
      kn: 'ಪ್ರಕಟಿತ ಕೃತಿ',
      en: 'Published Book',
    },
    type: 'book',
    coverImage: '/images/nigooda-alegalu-cover.jpg',
  },
  {
    id: 'vishwantaranga',
    title: {
      kn: 'ವಿಶ್ವಾಂತರಂಗ',
      en: 'Vishwantaranga',
    },
    genre: {
      kn: 'ಕವನ ಸಂಕಲನ',
      en: 'Poetry Collection',
    },
    countLabel: {
      kn: '50 ಕವನಗಳ ಸಂಗ್ರಹ',
      en: 'Collection of 50 Poems',
    },
    description: {
      kn: 'ಅಂತರಂಗದ ಭಾವಲಹರಿ, ಸಂಸ್ಕೃತಿ, ಪ್ರಕೃತಿ ಮತ್ತು ಬದುಕಿನ ಮೌಲ್ಯಗಳನ್ನು ಪದಗಳಲ್ಲಿ ಹಿಡಿದಿಟ್ಟಿರುವ 50 ಕವನಗಳ ಪ್ರಕಟಿತ ಸಂಕಲನ.',
      en: 'A published collection of fifty Kannada poems capturing inner reflections, nature, cultural memory, and philosophical depth.',
    },
    status: {
      kn: 'ಪ್ರಕಟಿತ ಕೃತಿ',
      en: 'Published Book',
    },
    type: 'book',
    coverImage: '/images/vishwantaranga-cover.jpg',
  },
  {
    id: 'panchabhutagalu',
    title: {
      kn: 'ಪಂಚಭೂತಗಳು',
      en: 'Panchabhutagalu',
    },
    genre: {
      kn: 'ಸಂಶೋಧನಾ ಪುಸ್ತಕ',
      en: 'Research Book',
    },
    countLabel: {
      kn: 'ಶಾಸ್ತ್ರೀಯ ಸಂಶೋಧನಾ ಕೃತಿ',
      en: 'Scholarly Research Work',
    },
    description: {
      kn: 'ಸಂಸ್ಕೃತ ದರ್ಶನ ಶಾಸ್ತ್ರ ಹಾಗೂ ಭಾರತೀಯ ತತ್ವಜ್ಞಾನದ ಹಿನ್ನೆಲೆಯಲ್ಲಿ ಪಂಚಮಹಾಭೂತಗಳ ಕುರಿತು ರಚಿಸಿದ ಸಂಶೋಧನಾ ಪುಸ್ತಕ.',
      en: 'A scholarly research work examining the classical concept of the five elements (Panchabhutas) within Indian philosophical tradition.',
    },
    status: {
      kn: 'ಸಂಶೋಧನಾ ಕೃತಿ',
      en: 'Research Publication',
    },
    type: 'research',
  },
];

export const SANSKRIT_COMPOSITIONS: SanskritComposition[] = [
  {
    id: 'vishwakarma-panchakam',
    title: {
      kn: 'ಶ್ರೀ ವಿಶ್ವಕರ್ಮ ಪಂಚಕಂ',
      en: 'Sri Vishwakarma Panchakam',
    },
    meter: {
      kn: 'ಅನುಷ್ಟುಪ್ ಛಂದಸ್ಸು',
      en: 'Anushtup Meter',
    },
    description: {
      kn: 'ಶ್ರೀ ವಿಶ್ವಕರ್ಮ ಪರಬ್ರಹ್ಮನ ಸ್ತುತಿಯಲ್ಲಿ ಅನುಷ್ಟುಪ್ ಛಂದಸ್ಸಿನಲ್ಲಿ ರಚಿತವಾದ ಐದು ಶ್ಲೋಕಗಳ ಸಂಸ್ಕೃತ ಸ್ತೋತ್ರ.',
      en: 'A five-verse Sanskrit devotional composition in praise of Sri Vishwakarma, composed in classical Anushtup meter.',
    },
  },
  {
    id: 'shankaracharya-panchakam',
    title: {
      kn: 'ಶಂಕರಾಚಾರ್ಯ ಪಂಚಕಂ',
      en: 'Shankaracharya Panchakam',
    },
    meter: {
      kn: 'ಅನುಷ್ಟುಪ್ ಛಂದಸ್ಸು',
      en: 'Anushtup Meter',
    },
    description: {
      kn: 'ಜಗದ್ಗುರು ಆದಿ ಶಂಕರಾಚಾರ್ಯರ ದರ್ಶನ ಮತ್ತು ಮಹಿಮೆಯನ್ನು ಸ್ಮರಿಸುವ ಅನುಷ್ಟುಪ್ ಛಂದಸ್ಸಿನ ಸಂಸ್ಕೃತ ಪಂಚಕ.',
      en: 'Five Sanskrit verses in Anushtup meter honouring Adi Shankaracharya and his timeless philosophical legacy.',
    },
  },
  {
    id: 'raghavendra-panchakam',
    title: {
      kn: 'ರಾಘವೇಂದ್ರ ಪಂಚಕಂ',
      en: 'Raghavendra Panchakam',
    },
    meter: {
      kn: 'ಅನುಷ್ಟುಪ್ ಛಂದಸ್ಸು',
      en: 'Anushtup Meter',
    },
    description: {
      kn: 'ಶ್ರೀ ರಾಘವೇಂದ್ರ ಸ್ವಾಮಿಗಳ ಕುರಿತು ಭಕ್ತಿಭಾವದಿಂದ ಅನುಷ್ಟುಪ್ ಛಂದಸ್ಸಿನಲ್ಲಿ ರಚಿಸಲಾದ ಸಂಸ್ಕೃತ ಶ್ಲೋಕ ಗುಚ್ಛ.',
      en: 'A devotional five-verse Sanskrit hymn dedicated to Sri Raghavendra Swami in Anushtup meter.',
    },
  },
  {
    id: 'vishwakarma-runamochaka',
    title: {
      kn: 'ವಿಶ್ವಕರ್ಮ ಋಣಮೋಚಕ',
      en: 'Vishwakarma Runamochaka',
    },
    meter: {
      kn: 'ಅನುಷ್ಟುಪ್ ಛಂದಸ್ಸು',
      en: 'Anushtup Meter',
    },
    description: {
      kn: 'ಸಂಕಷ್ಟ ನಿವಾರಣೆ ಮತ್ತು ಭಕ್ತರ ಕಲ್ಯಾಣಕ್ಕಾಗಿ ಅನುಷ್ಟುಪ್ ಛಂದಸ್ಸಿನಲ್ಲಿ ರಚಿತವಾದ ಸಂಸ್ಕೃತ ಋಣಮೋಚಕ ಸ್ತೋತ್ರ.',
      en: 'A traditional Sanskrit Runamochaka stotra dedicated to Sri Vishwakarma, composed in Anushtup meter.',
    },
  },
  {
    id: 'stotra-parijata',
    title: {
      kn: 'ಸ್ತೋತ್ರ ಪಾರಿಜಾತ',
      en: 'Stotra Parijata',
    },
    meter: {
      kn: 'ಅನುಷ್ಟುಪ್ ಛಂದಸ್ಸು',
      en: 'Anushtup Meter',
    },
    description: {
      kn: 'ಅನುಷ್ಟುಪ್ ಛಂದಸ್ಸಿನಲ್ಲಿ ರಚಿತವಾದ ವಿವಿಧ ಸಂಸ್ಕೃತ ಶ್ಲೋಕಗಳು ಮತ್ತು ಸ್ತೋತ್ರಗಳ ಸಂಗ್ರಹ.',
      en: 'A collection of Sanskrit verses and devotional hymns composed in classical Anushtup meter.',
    },
    sampleImage: '/images/stotra-parijata-pages.jpg',
  },
];

export const POPULAR_STORIES: ShortStoryItem[] = [
  {
    id: 'agumbe-cheluve',
    title: {
      kn: 'ಆಗುಂಬೆ ಚೆಲುವೆ',
      en: 'Agumbe Cheluve',
    },
    note: {
      kn: 'ಜನಪ್ರಿಯ ಕನ್ನಡ ಕಥೆ',
      en: 'Popular Kannada Story',
    },
  },
  {
    id: 'punarjanma',
    title: {
      kn: 'ಪುನರ್ಜನ್ಮ',
      en: 'Punarjanma',
    },
    note: {
      kn: 'ಜನಪ್ರಿಯ ಕನ್ನಡ ಕಥೆ',
      en: 'Popular Kannada Story',
    },
  },
  {
    id: 'gandharva-kanye',
    title: {
      kn: 'ಗಂಧರ್ವ ಕನ್ಯೆ',
      en: 'Gandharva Kanya',
    },
    note: {
      kn: 'ಜನಪ್ರಿಯ ಕನ್ನಡ ಕಥೆ',
      en: 'Popular Kannada Story',
    },
  },
  {
    id: 'kavya-sandesha',
    title: {
      kn: 'ಕಾವ್ಯ ಸಂದೇಶ',
      en: 'Kavya Sandesha',
    },
    note: {
      kn: 'ಜನಪ್ರಿಯ ಕನ್ನಡ ಕಥೆ',
      en: 'Popular Kannada Story',
    },
  },
];
