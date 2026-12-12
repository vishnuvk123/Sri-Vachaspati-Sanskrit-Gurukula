import type { LiteraryEvent, MediaBroadcast, NewspaperItem } from '../types/portfolio';

export const MEDIA_BROADCASTS: MediaBroadcast[] = [
  {
    id: 'big-fm-mangaluru',
    medium: 'radio',
    outlet: {
      kn: '92.7 BIG FM, ಮಂಗಳೂರು',
      en: '92.7 BIG FM, Mangaluru',
    },
    location: {
      kn: 'ಮಂಗಳೂರು',
      en: 'Mangaluru',
    },
    year: '2019',
    description: {
      kn: '2019ರಲ್ಲಿ ರೇಡಿಯೋ ಮಾಧ್ಯಮದಲ್ಲಿ ಅನೇಕ ಬಾರಿ ಸ್ವರಚಿತ ಕಥೆ ಮತ್ತು ಕವನ ವಾಚನ.',
      en: 'Multiple story and poetry readings broadcast on radio in 2019.',
    },
  },
  {
    id: 'panchajanya-puttur',
    medium: 'radio',
    outlet: {
      kn: '90.8 FM ಪಾಂಚಜನ್ಯ ರೇಡಿಯೋ, ಪುತ್ತೂರು',
      en: '90.8 FM Panchajanya Radio, Puttur',
    },
    location: {
      kn: 'ಪುತ್ತೂರು',
      en: 'Puttur',
    },
    year: '2019',
    description: {
      kn: '2019ರಲ್ಲಿ ಪಾಂಚಜನ್ಯ ಸಮುದಾಯ ಬಾನುಲಿಯಲ್ಲಿ ಅನೇಕ ಬಾರಿ ಕಥೆ ಮತ್ತು ಕವನ ವಾಚನ.',
      en: 'Multiple story and poetry recitations presented on Panchajanya Radio in 2019.',
    },
  },
  {
    id: 'namma-nakshatra-tv',
    medium: 'television',
    outlet: {
      kn: 'ನಮ್ಮ ನಕ್ಷತ್ರ ಟಿವಿ',
      en: 'Namma Nakshatra TV',
    },
    location: {
      kn: 'ಕರ್ನಾಟಕ',
      en: 'Karnataka',
    },
    description: {
      kn: 'ದೂರದರ್ಶನ ವಾಹಿನಿ ‘ನಮ್ಮ ನಕ್ಷತ್ರ ಟಿವಿ’ಯಲ್ಲಿ ವಿಶೇಷ ಸಂದರ್ಶನ ಪ್ರಸಾರವಾಗಿದೆ.',
      en: 'Featured in a televised interview on Namma Nakshatra TV.',
    },
  },
];

export const LITERARY_EVENTS: LiteraryEvent[] = [
  {
    id: 'madhura-sangama-event',
    title: {
      kn: 'ರಾಜ್ಯ ಮಟ್ಟದ ‘ಮಧುರ ಸಂಗಮ’ ಕವಿಗೋಷ್ಠಿ',
      en: 'State-level "Madhura Sangama" Kavi Goshthi',
    },
    location: { kn: 'ತುಮಕೂರು', en: 'Tumakuru' },
  },
  {
    id: 'bhavasangama-shivamogga',
    title: {
      kn: 'ರಾಜ್ಯ ಮಟ್ಟದ ‘ಭಾವಸಂಗಮ’ ಕವಿಗೋಷ್ಠಿ',
      en: 'State-level "Bhavasangama" Poetry Gathering',
    },
    organizerOrContext: {
      kn: 'ಹೆಸರಾಂತ ಸಾಹಿತಿ ರಾಜೇಂದ್ರ ಪಾಟೀಲ್ ಅವರ ಉಮಾಶಂಕರ ಪ್ರತಿಷ್ಠಾನ',
      en: 'Umashankar Pratishthana (led by Rajendra Patil)',
    },
    location: { kn: 'ಶಿವಮೊಗ್ಗ', en: 'Shivamogga' },
  },
  {
    id: 'ballari-district-sammelana',
    title: {
      kn: 'ಜಿಲ್ಲಾ ಮಟ್ಟದ ಸಾಹಿತ್ಯ ಸಮ್ಮೇಳನ',
      en: 'Ballari District Literary Conference',
    },
    location: { kn: 'ಬಳ್ಳಾರಿ', en: 'Ballari' },
  },
  {
    id: 'kalakuncha-davanagere',
    title: {
      kn: 'ರಾಜ್ಯ ಮಟ್ಟದ ‘ಕಲಾಕುಂಚ’ ಕವಿಗೋಷ್ಠಿ',
      en: 'State-level "Kalakuncha" Poetry Gathering',
    },
    location: { kn: 'ದಾವಣಗೆರೆ', en: 'Davanagere' },
  },
  {
    id: 'tanu-prakashana-chitradurga',
    title: {
      kn: 'ರಾಜ್ಯ ಮಟ್ಟದ ‘ತನು ಪ್ರಕಾಶನ’ ಕವಿಗೋಷ್ಠಿ',
      en: 'State-level "Tanu Prakashana" Poetry Gathering',
    },
    location: { kn: 'ಚಿತ್ರದುರ್ಗ', en: 'Chitradurga' },
  },
  {
    id: 'hampi-kavigoshthi',
    title: {
      kn: 'ರಾಜ್ಯ ಮಟ್ಟದ ಹಂಪಿ ಕವಿಗೋಷ್ಠಿ',
      en: 'State-level Hampi Poetry Gathering',
    },
    organizerOrContext: {
      kn: 'ಬರಹಗಾರ ಬಳಗ, ಹೂವಿನ ಹಡಗಲಿ',
      en: 'Barahagara Balaga, Hoovina Hadagali',
    },
    location: { kn: 'ಹಂಪಿ', en: 'Hampi' },
  },
  {
    id: 'ballari-state-kavigoshthi',
    title: {
      kn: 'ರಾಜ್ಯ ಮಟ್ಟದ ಬಳ್ಳಾರಿ ಕವಿಗೋಷ್ಠಿ',
      en: 'State-level Ballari Poetry Gathering',
    },
    location: { kn: 'ಬಳ್ಳಾರಿ', en: 'Ballari' },
  },
  {
    id: 'barisu-kannada-dindimava',
    title: {
      kn: '‘ಬಾರಿಸು ಕನ್ನಡ ಡಿಂಡಿಮವ’ ಕಾರ್ಯಕ್ರಮದ ಕವಿಗೋಷ್ಠಿ',
      en: '"Barisu Kannada Dindimava" Poetry Gathering',
    },
    location: { kn: 'ಬಳ್ಳಾರಿ', en: 'Ballari' },
  },
  {
    id: 'hsv-dundiraj-kavigoshthi',
    title: {
      kn: 'ಹಿರಿಯ ಸಾಹಿತಿಗಳ ಸಮ್ಮುಖದಲ್ಲಿ ಕವಿಗೋಷ್ಠಿ',
      en: 'Poetry Gathering with Senior Poets',
    },
    organizerOrContext: {
      kn: 'ಎಚ್.ಎಸ್. ವೆಂಕಟೇಶ್ ಮೂರ್ತಿ ಹಾಗೂ ದುಂಡಿರಾಜ್ ಅವರ ಸಮ್ಮುಖದಲ್ಲಿ',
      en: 'In the presence of H.S. Venkatesh Murthy and Dundiraj',
    },
    location: { kn: 'ಬಳ್ಳಾರಿ', en: 'Ballari' },
  },
  {
    id: 'yourquote-readings',
    title: {
      kn: 'ರಾಸ್ಯಂ / YourQuote ಕವನ ವಾಚನ',
      en: 'Rasyam / YourQuote Poetry Readings',
    },
    location: { kn: 'ಶಿವಮೊಗ್ಗ ಮತ್ತು ಬೆಂಗಳೂರು', en: 'Shivamogga & Bengaluru' },
    needsVerification: true,
  },
  {
    id: 'kota-shivaram-karanth-bhavana',
    title: {
      kn: 'ಕೋಟ ಶಿವರಾಮ ಕಾರಂತ ಭವನ ಕವನ ವಾಚನ',
      en: 'Poetry Reading at Kota Shivaram Karanth Bhavana',
    },
    location: { kn: 'ಉಡುಪಿ', en: 'Udupi' },
  },
  {
    id: 'ballari-sahitya-parishat',
    title: {
      kn: 'ಬಳ್ಳಾರಿ ಸಾಹಿತ್ಯ ಪರಿಷತ್ ಹಾಗೂ ಸ್ಥಳೀಯ ಕವಿಗೋಷ್ಠಿಗಳು',
      en: 'Ballari Sahitya Parishat & Local Poetry Gatherings',
    },
    location: { kn: 'ಬಳ್ಳಾರಿ', en: 'Ballari' },
  },
];

export const NEWSPAPER_APPEARANCES: NewspaperItem[] = [
  {
    id: 'karnataka-malla',
    name: { kn: 'ಕರ್ನಾಟಕ ಮಲ್ಲ', en: 'Karnataka Malla' },
    location: { kn: 'ಮುಂಬೈ', en: 'Mumbai' },
  },
  {
    id: 'janapratinidhi',
    name: { kn: 'ಜನಪ್ರತಿನಿಧಿ', en: 'Janapratinidhi' },
    location: { kn: 'ಕುಂದಾಪುರ', en: 'Kundapura' },
  },
  {
    id: 'jana-miditha',
    name: { kn: 'ಜನ ಮಿಡಿತ', en: 'Jana Miditha' },
  },
  {
    id: 'udayavani',
    name: { kn: 'ಉದಯವಾಣಿ', en: 'Udayavani' },
  },
  {
    id: 'vikasavani',
    name: { kn: 'ವಿಕಾಸವಾಣಿ', en: 'Vikasavani' },
  },
  {
    id: 'sahachintana',
    name: { kn: 'ಸಹಚಿಂತನ', en: 'Sahachintana' },
  },
  {
    id: 'vishwavani-sampada',
    name: { kn: 'ವಿಶ್ವವಾಣಿ ಸಂಪದಸಾಲು', en: 'Vishwavani Sampada Saalu' },
    needsVerification: true,
  },
  {
    id: 'kala-darpana',
    name: { kn: 'ಕಲಾ ದರ್ಪಣ', en: 'Kala Darpana' },
  },
];
