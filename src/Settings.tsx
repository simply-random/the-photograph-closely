import { useRef, useState } from 'react';
import { parseData, THEMES, type Data } from './data';
import { LANGUAGE_IDS, LANGUAGES, t, type LanguageSetting } from './i18n';
import { Modal } from './Modal';
import { allPhotos, photosIn, replacePhotos } from './photo';
import type { Change } from './store';

export function Settings({ data, change, onClose }: { data: Data; change: (c: Change) => void; onClose: () => void }) {
  const file = useRef<HTMLInputElement>(null);
  const [found, setFound] = useState<{ data: Data; photos: Record<string, string> | null } | null>(null);
  const [note, setNote] = useState('');
  const save = async () => {
    // Without the photos, the notes are still worth saving.
    const photos = await allPhotos().catch(() => undefined);
    const url = URL.createObjectURL(new Blob([JSON.stringify({ ...data, photos }, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `the-photograph-closely-${new Date().toLocaleDateString('sv')}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  };
  return (
    <Modal title={t('settings')} onClose={onClose}>
      {() => (
        <>
          <label>
            {t('language')}
            <select value={data.language} onChange={(e) => change(() => ({ language: e.target.value as LanguageSetting }))}>
              <option value="auto">{t('auto')}</option>
              {LANGUAGE_IDS.map((x) => (
                <option key={x} value={x} lang={x}>
                  {LANGUAGES[x]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t('colors')}
            <select value={data.theme} onChange={(e) => change(() => ({ theme: e.target.value as Data['theme'] }))}>
              {THEMES.map((x) => (
                <option key={x} value={x}>
                  {t(x)}
                </option>
              ))}
            </select>
          </label>
          <h3>{t('backup')}</h3>
          <p className="soft">{t('backupHint')}</p>
          <div className="split start">
            <button type="button" onClick={save}>
              {t('backupSave')}
            </button>
            <button type="button" onClick={() => file.current?.click()}>
              {t('backupRestore')}
            </button>
          </div>
          <input
            ref={file}
            type="file"
            accept=".json,application/json"
            hidden
            aria-label={t('backupRestore')}
            onChange={async (e) => {
              const chosen = e.target.files?.[0];
              e.target.value = '';
              if (!chosen) return;
              const text = await chosen.text().catch(() => '');
              const next = parseData(text);
              setFound(next && { data: next, photos: photosIn(text) });
              setNote(next ? '' : t('backupBad'));
            }}
          />
          {found && (
            <div className="ask">
              <p>{t('backupAsk')}</p>
              <div className="split start">
                <button
                  type="button"
                  className="go"
                  onClick={async () => {
                    setFound(null);
                    change(() => found.data);
                    // Backups from the first version hold no photos, so they leave the ones here alone.
                    const saved = !found.photos || (await replacePhotos(found.photos).then(() => true, () => false));
                    setNote(t(saved ? 'restored' : 'quiet.notSaved'));
                  }}
                >
                  {t('replace')}
                </button>
                <button type="button" onClick={() => setFound(null)}>
                  {t('cancel')}
                </button>
              </div>
            </div>
          )}
          <p role="status">{note}</p>
          <h3>{t('privacy')}</h3>
          <p className="soft">{t('privacyText')}</p>
        </>
      )}
    </Modal>
  );
}
