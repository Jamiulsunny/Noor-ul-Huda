export const API_CONFIG = {
  QURAN_API_BASE: import.meta.env.VITE_QURAN_API_BASE || 'https://api.alquran.cloud/v1',
  QURAN_COM_API_BASE: import.meta.env.VITE_QURAN_COM_API_BASE || 'https://api.quran.com/api/v4',
  HADITH_API_BASE: import.meta.env.VITE_HADITH_API_BASE || 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1',
  PRAYER_API_BASE: import.meta.env.VITE_PRAYER_API_BASE || 'https://api.aladhan.com/v1',
  AUDIO_CDN_BASE: import.meta.env.VITE_AUDIO_CDN_BASE || 'https://cdn.islamic.network/quran/audio/128',
};

export const RECITERS = [
  { id: 'ar.alafasy', name: 'Mishary Rashid Alafasy', nameBn: 'মিশারি রশিদ আল-আফাসি' },
  { id: 'ar.abdurrahmaansudais', name: 'Abdur-Rahman as-Sudais', nameBn: 'আব্দুর রহমান আস-সুদাইস' },
  { id: 'ar.husary', name: 'Mahmoud Khalil Al-Husary', nameBn: 'মাহমুদ খলিল আল-হুসারি' },
  { id: 'ar.minshawi', name: 'Mohamed Siddiq El-Minshawi', nameBn: 'মুহাম্মদ সিদ্দিক আল-মিনশাওয়ি' },
];

export const BANGLA_TRANSLATIONS = [
  { id: 'bn.bengali', name: 'Muhiuddin Khan (মুহিউদ্দীন খান)' },
  { id: 'bn.hoque', name: 'Zohurul Hoque (জহুরুল হক)' },
];

export const ENGLISH_TRANSLATIONS = [
  { id: 'en.sahih', name: 'Saheeh International' },
  { id: 'en.pickthall', name: 'Marmaduke Pickthall' },
  { id: 'en.yusufali', name: 'Abdullah Yusuf Ali' },
];

export const PRAYER_METHODS = [
  { id: 1, name: 'University of Islamic Sciences, Karachi (Recommended for Bangladesh/South Asia)' },
  { id: 2, name: 'Islamic Society of North America (ISNA)' },
  { id: 3, name: 'Muslim World League (MWL)' },
  { id: 4, name: 'Umm Al-Qura University, Makkah' },
  { id: 5, name: 'Egyptian General Authority of Survey' },
];

export const BANGLADESH_CITIES = [
  { name: 'Dhaka', nameBn: 'ঢাকা', lat: 23.8103, lng: 90.4125 },
  { name: 'Bogura', nameBn: 'বগুড়া', lat: 24.8465, lng: 89.3773 },
  { name: 'Chattogram', nameBn: 'চট্টগ্রাম', lat: 22.3569, lng: 91.7832 },
  { name: 'Sylhet', nameBn: 'সিলেট', lat: 24.8949, lng: 91.8687 },
  { name: 'Rajshahi', nameBn: 'রাজশাহী', lat: 24.3745, lng: 88.6042 },
  { name: 'Khulna', nameBn: 'খুলনা', lat: 22.8456, lng: 89.5403 },
  { name: 'Barishal', nameBn: 'বরিশাল', lat: 22.7010, lng: 90.3535 },
  { name: 'Rangpur', nameBn: 'রংপুর', lat: 25.7439, lng: 89.2752 },
  { name: 'Mymensingh', nameBn: 'ময়মনসিংহ', lat: 24.7471, lng: 90.4203 },
  { name: 'Makkah', nameBn: 'মক্কা', lat: 21.4225, lng: 39.8262 },
  { name: 'Madinah', nameBn: 'মদিনা', lat: 24.4672, lng: 39.6112 },
  { name: 'London', nameBn: 'লন্ডন', lat: 51.5074, lng: -0.1278 },
  { name: 'New York', nameBn: 'নিউ ইয়র্ক', lat: 40.7128, lng: -74.0060 },
];
