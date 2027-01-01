import { useEffect, useRef, useState } from 'react';
import { type Data, type Own } from './data';
import { Drawing } from './Drawing';
import type { Site } from './embed';
import { GROUPS, GUIDES, namesIn } from './guides';
import { guideText, language, resolveLanguage, setLanguage, t } from './i18n';
import { OwnDialog } from './OwnDialog';
import { Person } from './Person';
import { Settings } from './Settings';
import { useStore } from './store';

/** The page is in the address, so the phone's back button works. */
function usePage(): string {
  const read = () => location.hash.replace(/^#\/?/, '');
  const [page, setPage] = useState(read);
  useEffect(() => {
    const onHash = () => {
      setPage(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return page;
}

export function App() {
  const { data, change, damaged, saveFailed } = useStore();
  setLanguage(resolveLanguage(data.language));
  const page = usePage();
  const [dialog, setDialog] = useState<'settings' | 'add' | Own | null>(null);
  const [undo, setUndo] = useState<{ text: string; back: (d: Data) => Partial<Data> } | null>(null);
  /** Sites the reader agreed to load from, until the app is closed. */
  const [allowed, setAllowed] = useState<Site[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  const guide = GUIDES.find((g) => g.id === page);
  const own = data.own.find((o) => o.id === page);
  const name = guide ? namesIn(guide, language())[0] : own?.name;

  useEffect(() => {
    if (data.theme === 'auto') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = data.theme;
  }, [data.theme]);
  useEffect(() => {
    document.documentElement.lang = language() === 'zh' ? 'zh-Hans' : language();
  }, [data.language]);
  useEffect(() => {
    document.title = name ? `${name} · The Photograph, Closely` : 'The Photograph, Closely';
  }, [name]);
  // Tell screen readers about the new page, but leave focus alone when the app opens.
  useEffect(() => {
    if (!first.current) heading.current?.focus({ preventScroll: true });
    first.current = false;
  }, [page]);
  useEffect(() => {
    if (!undo) return;
    const timer = setTimeout(() => setUndo(null), 10000);
    return () => clearTimeout(timer);
  }, [undo]);

  const remove = (o: Own) => {
    const at = data.own.indexOf(o);
    const note = data.notes[o.id];
    change((d) => {
      const { [o.id]: _, ...notes } = d.notes;
      return { own: d.own.filter((x) => x.id !== o.id), notes };
    });
    setUndo({
      text: t('removed', { name: o.name }),
      back: (d) => ({ own: [...d.own.slice(0, at), o, ...d.own.slice(at)], notes: note ? { ...d.notes, [o.id]: note } : d.notes }),
    });
    setDialog(null);
    location.hash = '';
  };

  const status = (id: string) =>
    [data.tried.includes(id) && t('done'), data.notes[id] && t('hasNotes')].filter(Boolean).join(' · ');

  const groups: { title: string; people: { id: string; name: string; line?: string }[] }[] = [
    ...GROUPS.map((group) => ({
      title: t(`group.${group}`),
      people: GUIDES.filter((g) => g.group === group).map((g) => ({ id: g.id, name: namesIn(g, language())[0], line: guideText(g.id).line })),
    })),
    { title: t('group.own'), people: data.own },
  ];

  return (
    <>
      <header>
        {name ? <a href="#/" className="back">{t('all')}</a> : <span />}
        <button type="button" className="plain" onClick={() => setDialog('settings')}>
          {t('settings')}
        </button>
      </header>
      {damaged && <p className="alert">{t('damaged')}</p>}
      {saveFailed && <p className="alert" role="alert">{t('saveFailed')}</p>}
      <main>
        {name ? (
          <Person
            key={page}
            heading={heading}
            guide={guide ?? null}
            own={own ?? null}
            data={data}
            change={change}
            allowed={allowed}
            allow={(site) => setAllowed((a) => [...a, site])}
            onEdit={() => own && setDialog(own)}
          />
        ) : (
          <>
            <h1 ref={heading} tabIndex={-1}>
              The Photograph, Closely
            </h1>
            <p className="lead">{t('lead')}</p>
            {groups.map(
              (group) =>
                group.people.length > 0 && (
                  <section key={group.title} className="group">
                    <h2>{group.title}</h2>
                    <ul className="people">
                      {group.people.map((p) => (
                        <li key={p.id}>
                          <a href={`#/${p.id}`}>
                            <Drawing id={p.id} />
                            <h3>{p.name}</h3>
                            {p.line && <p>{p.line}</p>}
                            {status(p.id) && <p className="done">{status(p.id)}</p>}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </section>
                ),
            )}
            <button type="button" onClick={() => setDialog('add')}>
              {t('add')}
            </button>
          </>
        )}
      </main>
      <footer>
        <p>{t('footer')}</p>
        <p>{t('rights')}</p>
      </footer>
      <div className="undo" role="status">
        {undo && (
          <p>
            {undo.text}
            <button type="button" className="plain" onClick={() => (change(undo.back), setUndo(null))}>
              {t('undo')}
            </button>
          </p>
        )}
      </div>
      {dialog === 'settings' && <Settings data={data} change={change} onClose={() => setDialog(null)} />}
      {dialog && dialog !== 'settings' && (
        <OwnDialog
          own={dialog === 'add' ? null : dialog}
          onSave={(o) => {
            change((d) => ({ own: d.own.some((x) => x.id === o.id) ? d.own.map((x) => (x.id === o.id ? o : x)) : [...d.own, o] }));
            location.hash = `/${o.id}`;
          }}
          onRemove={remove}
          onClose={() => setDialog(null)}
        />
      )}
    </>
  );
}
