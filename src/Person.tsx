import { useEffect, useState, type Ref } from 'react';
import type { Data, Own } from './data';
import { Drawing } from './Drawing';
import { embedFor, siteOf, type Site } from './embed';
import { namesIn, type GUIDES, type Link } from './guides';
import { guideText, language, questions, t } from './i18n';
import type { Change } from './store';

function useOnline(): boolean {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const on = () => setOnline(navigator.onLine);
    window.addEventListener('online', on);
    window.addEventListener('offline', on);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', on);
    };
  }, []);
  return online;
}

interface Props {
  heading: Ref<HTMLHeadingElement>;
  guide: (typeof GUIDES)[number] | null;
  own: Own | null;
  data: Data;
  change: (c: Change) => void;
  allowed: Site[];
  allow: (site: Site) => void;
  onEdit: () => void;
}

type Work = Link & { title: string; notice?: string };
const ownWork = (url: string): Work => {
  const e = embedFor(url);
  return { url, title: e ? t(`kind.${e.kind}`) : siteOf(url) };
};

export function Person({ heading, guide, own, data, change, allowed, allow, onEdit }: Props) {
  const id = (guide ?? own)!.id;
  const text = guide && guideText(guide.id);
  const [name, other] = guide ? namesIn(guide, language()) : [own!.name];
  const works: Work[] = guide ? guide.links.map((l, i) => ({ ...l, ...text!.works[i] })) : own!.links.map(ownWork);
  const [at, setAt] = useState(0);
  const work = works[Math.min(at, works.length - 1)];
  const tried = data.tried.includes(id);

  return (
    <article>
      <div className="name">
        <h1 ref={heading} tabIndex={-1}>
          {name}
        </h1>
        {other && <p lang={other === guide?.name ? 'en' : 'ja'}>{other}</p>}
        {own && (
          <button type="button" onClick={onEdit}>
            {t('edit')}
          </button>
        )}
      </div>

      <section className="look" aria-label={t('look')}>
        {work ? (
          <>
            <Stage key={work.url} id={id} work={work} name={name} allowed={allowed} allow={allow} />
            {works.length > 1 && (
              <div className="works" role="group" aria-label={t('choose')}>
                {works.map((w, i) => (
                  <button key={w.url} type="button" aria-pressed={w.url === work.url} onClick={() => setAt(i)}>
                    {w.title}
                  </button>
                ))}
              </div>
            )}
            {work.notice && (
              <details key={`n${work.url}`}>
                <summary>{t('looked')}</summary>
                <p>{work.notice}</p>
              </details>
            )}
          </>
        ) : (
          <p className="soft">{t('noLinks')}</p>
        )}
      </section>

      <div className="read">
        {text && <p>{text.about}</p>}
        <section>
          <h2>{t(text ? 'lookFor' : 'ask')}</h2>
          <ul>
            {(text?.lookFor ?? questions()).map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
        {text && (
          <section>
            <h2>{t('try', { title: text.exercise.title })}</h2>
            <ol>
              {text.exercise.steps.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ol>
            <label className="check">
              <input
                type="checkbox"
                checked={tried}
                onChange={() => change((d) => ({ tried: tried ? d.tried.filter((x) => x !== id) : [...d.tried, id] }))}
              />
              {t('tried')}
            </label>
          </section>
        )}
        <section>
          <h2 id="notes">{t('notes')}</h2>
          <textarea
            aria-labelledby="notes"
            rows={6}
            placeholder={t('notesHint')}
            value={data.notes[id] ?? ''}
            onChange={(e) => {
              const text = e.target.value;
              change((d) => {
                const { [id]: _, ...rest } = d.notes;
                return { notes: text ? { ...rest, [id]: text } : rest };
              });
            }}
          />
          <p className="soft">{t('notesSaved')}</p>
        </section>
      </div>
    </article>
  );
}

function Stage({ id, work, name, allowed, allow }: { id: string; work: Work; name: string } & Pick<Props, 'allowed' | 'allow'>) {
  const online = useOnline();
  const [loaded, setLoaded] = useState(false);
  const embed = embedFor(work.url);
  const site = embed?.site ?? siteOf(work.url);
  const open = (
    <a href={work.url} target="_blank" rel="noopener noreferrer">
      {t('openOn', { site })}
    </a>
  );
  if (embed && online && allowed.includes(embed.site))
    return (
      <figure aria-busy={!loaded}>
        {!loaded && (
          <p className="loading" role="status">
            {t('loading', { site })}
          </p>
        )}
        <iframe
          className={embed.kind}
          src={embed.src}
          title={`${work.title}, ${name}, ${site}`}
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
          allowFullScreen
          onLoad={() => setLoaded(true)}
        />
        <figcaption>
          {name}. {t('nothing')} {open}
        </figcaption>
      </figure>
    );
  return (
    <div className="stage">
      <Drawing id={id} />
      <div>
        {!online ? (
          <p>{t('offline')}</p>
        ) : embed ? (
          <>
            <button type="button" className="go" onClick={() => allow(embed.site)}>
              {t('show', { site })}
            </button>
            <p>{t('visit', { site })}</p>
          </>
        ) : (
          <>
            <a className="button go" href={work.url} target="_blank" rel="noopener noreferrer">
              {work.title === site ? t('seeSite') : t('see', { title: work.title })}
            </a>
            <p>
              {t('opens', { site })} {work.nude && <strong>{t('nude')}</strong>}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
