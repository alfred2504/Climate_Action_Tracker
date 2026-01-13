import { openDB } from 'idb'

export const dbPromise = openDB('climate-db', 1, {
  upgrade(db) {
    db.createObjectStore('cache')
  },
})

export async function saveCache(key: string, data: any) {
  const db = await dbPromise
  await db.put('cache', data, key)
}

export async function getCache(key: string) {
  const db = await dbPromise
  return db.get('cache', key)
}