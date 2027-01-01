import { useEffect, useRef, useState } from 'react';
import { Drawing } from './Drawing';
import type { Site } from './embed';
import { GROUPS, GUIDES, namesIn } from './guides';
import { guideText, language, resolveLanguage, setLanguage, t } from './i18n';
import { Person } from './Person';
import { Quiet } from './Quiet';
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
  const [settings, setSettings] = useState(false);
  /** Sites the reader agreed to load from, until the app is closed. */
  const [allowed, setAllowed] = useState<Site[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  // #/id is the quiet page; #/id/more has the pictures, the guide and the notes.
  const [id, more] = page.split('/');
  const guide = GUIDES.find((g) => g.id === id);
  const name = guide && namesIn(guide, language())[0];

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

  const status = (id: string) =>
    [data.tried.includes(id) && t('done'), data.notes[id] && t('hasNotes')].filter(Boolean).join(' · ');

  const groups = GROUPS.map((group) => ({
    title: t(`group.${group}`),
    people: GUIDES.filter((g) => g.group === group).map((g) => ({ id: g.id, name: namesIn(g, language())[0], line: guideText(g.id).line })),
  }));

  const allow = (site: Site) => setAllowed((a) => (a.includes(site) ? a : [...a, site]));

  if (guide && !more) return <Quiet key={id} heading={heading} guide={guide} allow={allow} />;

  return (
    <>
      <header>
        {name ? <a href="#/" className="back">{t('all')}</a> : <span />}
        <button type="button" className="plain" onClick={() => setSettings(true)}>
          {t('settings')}
        </button>
      </header>
      {damaged && <p className="alert">{t('damaged')}</p>}
      {saveFailed && <p className="alert" role="alert">{t('saveFailed')}</p>}
      <main>
        {guide ? (
          <Person
            key={page}
            heading={heading}
            guide={guide}
            data={data}
            change={change}
            allowed={allowed}
            allow={allow}
          />
        ) : (
          <>
            <h1 ref={heading} tabIndex={-1}>
              The Photograph, Closely
            </h1>
            <p className="lead">{t('lead')}</p>
            {groups.map((group) => (
              <section key={group.title} className="group">
                <h2>{group.title}</h2>
                <ul className="people">
                  {group.people.map((p) => (
                    <li key={p.id}>
                      <a href={`#/${p.id}`}>
                        <Drawing id={p.id} />
                        <h3>{p.name}</h3>
                        <p>{p.line}</p>
                        {status(p.id) && <p className="done">{status(p.id)}</p>}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </>
        )}
      </main>
      <footer>
        <p>{t('footer')}</p>
        <p>{t('rights')}</p>
      </footer>
      {settings && <Settings data={data} change={change} onClose={() => setSettings(false)} />}
    </>
  );
}
