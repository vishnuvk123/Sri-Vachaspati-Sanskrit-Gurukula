import type { AnthologyItem } from '../types/portfolio';

export const POETRY_ANTHOLOGIES: AnthologyItem[] = [
  {
    id: 'madhura-sangama-anthology',
    title: {
      kn: 'ಮಧುರ ಸಂಗಮ ಕವನಸಂಕಲನ',
      en: 'Madhura Sangama Poetry Anthology',
    },
    location: { kn: 'ತುಮಕೂರು', en: 'Tumakuru' },
  },
  {
    id: 'sankranti-vaibhava',
    title: {
      kn: 'ಸಂಕ್ರಾಂತಿ ವೈಭವ ಕವನಸಂಕಲನ',
      en: 'Sankranti Vaibhava Poetry Anthology',
    },
    location: { kn: 'ಬಳ್ಳಾರಿ', en: 'Ballari' },
  },
  {
    id: 'hudukata',
    title: {
      kn: 'ಹುಡುಕಾಟ ಕವನಸಂಕಲನ',
      en: 'Hudukata Poetry Anthology',
    },
  },
  {
    id: 'chinnada-salu',
    title: {
      kn: 'ಚಿನ್ನದ ಸಾಲು ಕವನಸಂಕಲನ',
      en: 'Chinnada Salu Poetry Anthology',
    },
    editorOrOrganizer: {
      kn: 'ಸಂಪಾದನೆ / ಆಯೋಜನೆ: ಬಸವರಾಜ ಬಿಸಲಹಳ್ಳಿ',
      en: 'Compiled / Organised by: Basavaraja Bisalahalli',
    },
    location: { kn: 'ಬಳ್ಳಾರಿ', en: 'Ballari' },
  },
  {
    id: 'kaigolu',
    title: {
      kn: 'ಕೈಗೋಲು ಕವನಸಂಕಲನ',
      en: 'Kaigolu Poetry Anthology',
    },
    editorOrOrganizer: {
      kn: 'ರಂಗ ಕಲಾವಿದರು ಎಸ್. ಮಂಜುನಾಥ್',
      en: 'Theatre Artist S. Manjunath',
    },
    location: { kn: 'ಬಳ್ಳಾರಿ', en: 'Ballari' },
  },
  {
    id: 'barahagara-balaga-anthology',
    title: {
      kn: 'ಬರಹಗಾರ ಬಳಗ ಕವನಸಂಕಲನ (ಶೀರ್ಷಿಕೆ ಪರಿಶೀಲನೆಯಲ್ಲಿ)',
      en: 'Barahagara Balaga Poetry Anthology (Title pending verification)',
    },
    editorOrOrganizer: {
      kn: 'ಬರಹಗಾರ ಬಳಗ',
      en: 'Barahagara Balaga',
    },
    location: { kn: 'ಹೂವಿನ ಹಡಗಲಿ', en: 'Hoovina Hadagali' },
    needsVerification: true,
  },
];
