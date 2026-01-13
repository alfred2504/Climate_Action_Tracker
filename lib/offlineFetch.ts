import { saveCache, getCache } from './indexeddb'

export async function offlineFetch<T>(
  key: string,
  fetcher: () => Promise<T>
): Promise<T> {
  if (navigator.onLine) {
    const data = await fetcher()
    await saveCache(key, data)
    return data
  }

  const cached = await getCache(key)
  if (!cached) throw new Error('No cached data available')
  return cached
}