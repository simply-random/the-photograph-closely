/** The reader's own photos. They stay on this device, in IndexedDB, because localStorage is too small for them. */
const LONGEST = 1600;

function run<T>(mode: IDBTransactionMode, work: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open('the-photograph-closely-photos', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('photos');
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result;
      const tx = db.transaction('photos', mode);
      const request = work(tx.objectStore('photos'));
      // Wait for the whole transaction: only then is the photo really saved.
      tx.oncomplete = () => (db.close(), resolve(request.result));
      tx.onabort = () => (db.close(), reject(tx.error));
    };
  });
}

/** Photos are kept as data addresses, by photographer and turn, so a backup can hold them as they are. */
export const loadPhoto = (id: string) => run<string | undefined>('readonly', (s) => s.get(id));
export const savePhoto = (id: string, photo: string) => run('readwrite', (s) => s.put(photo, id));
export const removePhoto = (id: string) => run('readwrite', (s) => s.delete(id));

export async function allPhotos(): Promise<Record<string, string>> {
  const ids = await run('readonly', (s) => s.getAllKeys());
  const photos = await run<string[]>('readonly', (s) => s.getAll());
  return Object.fromEntries(ids.map((id, i) => [String(id), photos[i]]));
}
/** All or nothing: if one photo can't be saved, the old ones stay. */
export const replacePhotos = (photos: Record<string, string>) =>
  run('readwrite', (s) => {
    const cleared = s.clear();
    for (const [id, photo] of Object.entries(photos)) s.put(photo, id);
    return cleared;
  });

/** The photos in a backup, or null when it was made before photos existed. Anything but a JPEG is left out. */
export function photosIn(backup: string): Record<string, string> | null {
  const { photos } = JSON.parse(backup) as { photos?: unknown };
  if (typeof photos !== 'object' || photos === null) return null;
  return Object.fromEntries(
    Object.entries(photos).filter((p): p is [string, string] => typeof p[1] === 'string' && /^data:image\/jpeg;base64,[\w+/=]+$/.test(p[1])),
  );
}

/** A smaller copy, without the location and camera details in the original file. Throws if it isn't a picture. */
export async function shrink(file: Blob): Promise<string> {
  const picture = await createImageBitmap(file);
  const scale = Math.min(1, LONGEST / Math.max(picture.width, picture.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(picture.width * scale));
  canvas.height = Math.max(1, Math.round(picture.height * scale));
  canvas.getContext('2d')!.drawImage(picture, 0, 0, canvas.width, canvas.height);
  picture.close();
  return canvas.toDataURL('image/jpeg', 0.88);
}
