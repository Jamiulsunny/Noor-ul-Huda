import { API_CONFIG } from '../../constants/config';
import { fetchWithCache } from '../api/httpClient';

export const HADITH_COLLECTIONS = [
  { id: 'bukhari', nameEn: 'Sahih al-Bukhari', nameBn: 'সহীহ আল-বুখারী', arEdition: 'ara-bukhari', enEdition: 'eng-bukhari', bnEdition: 'ben-bukhari', totalSample: 7563 },
  { id: 'muslim', nameEn: 'Sahih Muslim', nameBn: 'সহীহ মুসলিম', arEdition: 'ara-muslim', enEdition: 'eng-muslim', bnEdition: 'ben-muslim', totalSample: 3032 },
  { id: 'abudawud', nameEn: 'Sunan Abi Dawud', nameBn: 'সুনান আবূ দাঊদ', arEdition: 'ara-abudawud', enEdition: 'eng-abudawud', bnEdition: 'ben-abudawud', totalSample: 5274 },
  { id: 'tirmidhi', nameEn: "Jami' at-Tirmidhi", nameBn: 'জামে আত-তিরমিযী', arEdition: 'ara-tirmidhi', enEdition: 'eng-tirmidhi', bnEdition: 'ben-tirmidhi', totalSample: 3956 },
  { id: 'nasai', nameEn: "Sunan an-Nasa'i", nameBn: 'সুনান আন-নাসাঈ', arEdition: 'ara-nasai', enEdition: 'eng-nasai', bnEdition: 'ben-nasai', totalSample: 5758 },
  { id: 'ibnmajah', nameEn: 'Sunan Ibn Majah', nameBn: 'সুনান ইবনু মাজাহ', arEdition: 'ara-ibnmajah', enEdition: 'eng-ibnmajah', bnEdition: 'ben-ibnmajah', totalSample: 4341 },
  { id: 'malik', nameEn: 'Muwatta Malik', nameBn: 'মুয়াত্তা মালিক', arEdition: 'ara-malik', enEdition: 'eng-malik', bnEdition: 'ben-malik', totalSample: 1858 }
];

/**
 * Fetches a single Hadith with Arabic, English, and Bangla (when available) + authentic grading.
 */
export async function getHadithByNumber(collectionId, hadithNumber) {
  const col = HADITH_COLLECTIONS.find((c) => c.id === collectionId) || HADITH_COLLECTIONS[0];
  const base = API_CONFIG.HADITH_API_BASE;

  const [arRes, enRes, bnRes] = await Promise.allSettled([
    fetchWithCache(`${base}/editions/${col.arEdition}/${hadithNumber}.min.json`),
    fetchWithCache(`${base}/editions/${col.enEdition}/${hadithNumber}.min.json`),
    fetchWithCache(`${base}/editions/${col.bnEdition}/${hadithNumber}.min.json`)
  ]);

  const arHadith = arRes.status === 'fulfilled' ? arRes.value?.hadiths?.[0] : null;
  const enHadith = enRes.status === 'fulfilled' ? enRes.value?.hadiths?.[0] : null;
  const bnHadith = bnRes.status === 'fulfilled' ? bnRes.value?.hadiths?.[0] : null;

  if (!arHadith && !enHadith) {
    throw new Error(`Hadith #${hadithNumber} could not be retrieved from ${col.nameEn}.`);
  }

  return {
    collectionId: col.id,
    collectionNameEn: col.nameEn,
    collectionNameBn: col.nameBn,
    hadithNumber: enHadith?.hadithnumber || arHadith?.hadithnumber || hadithNumber,
    arabic: arHadith?.text || '',
    english: enHadith?.text || '',
    bangla: bnHadith?.text || '',
    grades: enHadith?.grades || arHadith?.grades || [],
    reference: enHadith?.reference || arHadith?.reference || null
  };
}

/**
 * Fetches a range of Hadiths (e.g., 1..15) for browsing a collection smoothly.
 */
export async function getHadithRange(collectionId, start = 1, count = 10) {
  const numbers = Array.from({ length: count }, (_, i) => start + i);
  const results = await Promise.allSettled(
    numbers.map((num) => getHadithByNumber(collectionId, num))
  );
  return results
    .filter((r) => r.status === 'fulfilled')
    .map((r) => r.value);
}
