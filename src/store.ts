import { useCallback, useEffect, useState } from 'react';
import { DAMAGED_KEY, freshData, parseData, STORAGE_KEY, type Data } from './data';

function load(): { data: Data; damaged: boolean } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const data = raw ? parseData(raw) : freshData();
    if (data) return { data, damaged: false };
    // Never throw saved data away: put it aside where it can still be recovered.
    localStorage.setItem(DAMAGED_KEY, raw!);
    return { data: freshData(), damaged: true };
  } catch {
    return { data: freshData(), damaged: false };
  }
}

export type Change = (d: Data) => Partial<Data>;

export function useStore() {
  const [initial] = useState(load);
  const [data, setData] = useState(initial.data);
  const [saveFailed, setSaveFailed] = useState(false);
  const change = useCallback((c: Change) => setData((d) => ({ ...d, ...c(d) })), []);

  useEffect(() => {
    try {
      const next = JSON.stringify(data);
      if (localStorage.getItem(STORAGE_KEY) !== next) localStorage.setItem(STORAGE_KEY, next);
      setSaveFailed(false);
    } catch {
      setSaveFailed(true);
    }
  }, [data]);

  // Follow changes made in another tab, so that neither overwrites the other.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      const next = e.key === STORAGE_KEY && e.newValue ? parseData(e.newValue) : null;
      if (next) setData(next);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return { data, change, damaged: initial.damaged, saveFailed };
}
