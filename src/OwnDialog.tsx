import { useState } from 'react';
import { newId, type Own } from './data';
import { webLink } from './embed';
import { t } from './i18n';
import { Modal } from './Modal';

interface Props {
  own: Own | null;
  onSave: (o: Own) => void;
  onRemove: (o: Own) => void;
  onClose: () => void;
}

export function OwnDialog({ own, onSave, onRemove, onClose }: Props) {
  const [name, setName] = useState(own?.name ?? '');
  const [links, setLinks] = useState(own?.links.join('\n') ?? '');
  const [error, setError] = useState('');
  return (
    <Modal title={t(own ? 'editTitle' : 'add')} onClose={onClose}>
      {(close) => (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const lines = links.split('\n').map((l) => l.trim()).filter(Boolean);
            const bad = lines.find((l) => !webLink(l));
            if (!name.trim()) return setError(t('noName'));
            if (bad) return setError(t('badLink', { link: bad }));
            onSave({ id: own?.id ?? newId(), name: name.trim(), links: [...new Set(lines.map((l) => webLink(l)!))] });
            close();
          }}
        >
          <label>
            {t('name')}
            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="off" />
          </label>
          <label>
            {t('links')}
            <textarea rows={4} value={links} onChange={(e) => setLinks(e.target.value)} inputMode="url" autoCapitalize="off" spellCheck={false} />
          </label>
          <p className="soft">{t('linksHint')}</p>
          <p className="error" role="alert">{error}</p>
          <div className="split">
            <button type="submit" className="go">
              {t('save')}
            </button>
            {own && (
              <button type="button" className="plain" onClick={() => onRemove(own)}>
                {t('remove')}
              </button>
            )}
          </div>
        </form>
      )}
    </Modal>
  );
}
