import { API_CONFIG } from '../../constants/config';
import { fetchWithCache } from '../api/httpClient';

/**
 * Fetches accurate daily Prayer Times & Hijri date using AlAdhan API.
 * Method 1 = University of Islamic Sciences, Karachi (standard for Bangladesh).
 */
export async function getPrayerTimesByCoords(lat, lng, method = 1, adjustment = 0) {
  const timestamp = Math.floor(Date.now() / 1000);
  const url = `${API_CONFIG.PRAYER_API_BASE}/timings/${timestamp}?latitude=${lat}&longitude=${lng}&method=${method}&adjustment=${adjustment}`;
  const res = await fetchWithCache(url, 1000 * 60 * 15);
  if (!res || res.code !== 200) {
    throw new Error('Unable to retrieve prayer times for selected coordinates.');
  }
  return res.data;
}

/**
 * Fetches a full Gregorian month calendar with Hijri dates & Sehri/Iftar times.
 */
export async function getMonthlyCalendar(year, month, lat, lng, method = 1, adjustment = 0) {
  const url = `${API_CONFIG.PRAYER_API_BASE}/calendar/${year}/${month}?latitude=${lat}&longitude=${lng}&method=${method}&adjustment=${adjustment}`;
  const res = await fetchWithCache(url, 1000 * 60 * 60);
  if (!res || res.code !== 200) {
    throw new Error('Unable to load Islamic calendar data.');
  }
  return res.data;
}

/**
 * Computes accurate Great Circle Qibla bearing from North (0..360 deg) toward Kaaba (21.4225° N, 39.8262° E).
 */
export function calculateQiblaBearing(lat, lng) {
  const kaabaLat = (21.4225 * Math.PI) / 180;
  const kaabaLng = (39.8262 * Math.PI) / 180;
  const userLat = (lat * Math.PI) / 180;
  const userLng = (lng * Math.PI) / 180;

  const deltaLng = kaabaLng - userLng;
  const y = Math.sin(deltaLng);
  const x = Math.cos(userLat) * Math.tan(kaabaLat) - Math.sin(userLat) * Math.cos(deltaLng);
  let bearing = (Math.atan2(y, x) * 180) / Math.PI;
  return (bearing + 360) % 360;
}
