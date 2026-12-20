const memoryCache = new Map();

export async function fetchWithCache(url, ttlMs = 1000 * 60 * 30) {
  const now = Date.now();
  if (memoryCache.has(url)) {
    const { timestamp, data } = memoryCache.get(url);
    if (now - timestamp < ttlMs) {
      return data;
    }
  }

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`API request failed (${response.status}): ${response.statusText}`);
  }
  const data = await response.json();
  memoryCache.set(url, { timestamp: now, data });
  return data;
}
