import { API_CONFIG } from '../../constants/config';
import { fetchWithCache } from '../api/httpClient';

/**
 * Fetches full Surah with Uthmani Arabic, Bangla translation, and English translation.
 * Source: AlQuran.cloud (Verified Tanzil / Quran Foundation editions)
 */
export async function getSurahDetail(surahNumber, bnEdition = 'bn.bengali', enEdition = 'en.sahih') {
  const url = `${API_CONFIG.QURAN_API_BASE}/surah/${surahNumber}/editions/quran-uthmani,${bnEdition},${enEdition}`;
  const res = await fetchWithCache(url);
  if (!res || res.code !== 200 || !Array.isArray(res.data) || res.data.length < 3) {
    throw new Error('Unable to load verified Surah data.');
  }

  const [arabicData, banglaData, englishData] = res.data;
  const ayahs = arabicData.ayahs.map((ayah, idx) => ({
    number: ayah.number, // Global Ayah number (1..6236)
    numberInSurah: ayah.numberInSurah,
    arabic: ayah.text,
    bangla: banglaData.ayahs[idx]?.text || '',
    english: englishData.ayahs[idx]?.text || '',
    juz: ayah.juz,
    page: ayah.page,
    hizbQuarter: ayah.hizbQuarter,
    ruku: ayah.ruku,
    sajda: Boolean(ayah.sajda)
  }));

  return {
    number: arabicData.number,
    name: arabicData.name,
    englishName: arabicData.englishName,
    englishNameTranslation: arabicData.englishNameTranslation,
    revelationType: arabicData.revelationType,
    numberOfAyahs: arabicData.numberOfAyahs,
    ayahs
  };
}

/**
 * Fetches a complete Juz (1..30) with Arabic, Bangla, and English editions.
 */
export async function getJuzDetail(juzNumber, bnEdition = 'bn.bengali', enEdition = 'en.sahih') {
  const [arRes, bnRes, enRes] = await Promise.all([
    fetchWithCache(`${API_CONFIG.QURAN_API_BASE}/juz/${juzNumber}/quran-uthmani`),
    fetchWithCache(`${API_CONFIG.QURAN_API_BASE}/juz/${juzNumber}/${bnEdition}`),
    fetchWithCache(`${API_CONFIG.QURAN_API_BASE}/juz/${juzNumber}/${enEdition}`)
  ]);

  if (arRes.code !== 200) throw new Error('Unable to load Juz data.');

  const ayahs = arRes.data.ayahs.map((ayah, idx) => ({
    number: ayah.number,
    numberInSurah: ayah.numberInSurah,
    surahNumber: ayah.surah.number,
    surahEnglishName: ayah.surah.englishName,
    surahArabicName: ayah.surah.name,
    arabic: ayah.text,
    bangla: bnRes.data?.ayahs?.[idx]?.text || '',
    english: enRes.data?.ayahs?.[idx]?.text || '',
    juz: ayah.juz,
    page: ayah.page
  }));

  return {
    juzNumber,
    ayahs
  };
}

/**
 * Fetches authentic Tafsir for a specific verse from Quran.com API v4.
 * Supports Ibn Kathir (English: 169, Bangla: 164 - Tafsir Ibn Kathir / Abu Bakr Zakaria: 166)
 */
export async function getAyahTafsir(surahNumber, ayahNumber, tafsirId = 166) {
  const verseKey = `${surahNumber}:${ayahNumber}`;
  const url = `${API_CONFIG.QURAN_COM_API_BASE}/tafsirs/${tafsirId}/by_ayah/${verseKey}`;
  const res = await fetchWithCache(url);
  if (!res || !res.tafsir) {
    throw new Error('Authentic Tafsir unavailable for this verse.');
  }
  return {
    verseKey,
    text: res.tafsir.text,
    resourceName: res.tafsir.resource_name || 'Verified Tafsir Resource',
    languageName: res.tafsir.language_name || 'Bangla / English'
  };
}

/**
 * Search Quran text in English or Bangla using AlQuran.cloud search endpoint
 */
export async function searchQuranText(keyword, edition = 'en.sahih') {
  if (!keyword || keyword.trim().length < 2) return [];
  const encoded = encodeURIComponent(keyword.trim());
  const url = `${API_CONFIG.QURAN_API_BASE}/search/${encoded}/all/${edition}`;
  const res = await fetchWithCache(url, 1000 * 60 * 10);
  if (!res || res.code !== 200 || !res.data?.matches) {
    return [];
  }
  return res.data.matches.slice(0, 40).map((m) => ({
    number: m.number,
    numberInSurah: m.numberInSurah,
    text: m.text,
    surahNumber: m.surah.number,
    surahName: m.surah.englishName,
    surahArabic: m.surah.name
  }));
}

/**
 * Returns direct MP3 audio stream URL for a global Ayah number (1..6236)
 */
export function getAyahAudioUrl(globalAyahNumber, reciterId = 'ar.alafasy') {
  return `${API_CONFIG.AUDIO_CDN_BASE}/${reciterId}/${globalAyahNumber}.mp3`;
}
