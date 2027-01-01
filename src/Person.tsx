import { useEffect, useState, type Ref } from 'react';
import { Drawing } from './Drawing';
import { embedFor, siteOf, type Site } from './embed';
import { namesIn, type GUIDES, type Link } from './guides';
import { guideText, language, t } from './i18n';

export function useOnline(): boolean {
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

const PATIENCE_SECONDS = 10;
/** Whether a frame is ready. Some pages load a hundred photos before they say so, so stop waiting after a while. */
export function useLoaded(started: boolean): [boolean, () => void] {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (!started || loaded) return;
    const timer = setTimeout(() => setLoaded(true), PATIENCE_SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [started, loaded]);
  return [loaded, () => setLoaded(true)];
}

interface Props {
  heading: Ref<HTMLHeadingElement>;
  guide: (typeof GUIDES)[number];
  allowed: Site[];
  allow: (site: Site) => void;
}

type Work = Link & { title: string; notice?: string };

export function Person({ heading, guide, allowed, allow }: Props) {
  const id = guide.id;
  const text = guideText(id);
  const [name, other] = namesIn(guide, language());
  const works: Work[] = guide.links.map((l, i) => ({ ...l, ...text.works[i] }));
  const [at, setAt] = useState(0);
  const work = works[at];

  return (
    <article>
      <div className="name">
        <h1 ref={heading} tabIndex={-1}>
          {name}
        </h1>
        {other && <p lang={other === guide.name ? 'en' : 'ja'}>{other}</p>}
      </div>

      <section className="look" aria-label={t('look')}>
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
      </section>

      <div className="read">
        <p>{text.about}</p>
        <section>
          <h2>{t('lookFor')}</h2>
          <ul>
            {text.lookFor.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2>{t('try', { title: text.exercise.title })}</h2>
          <ol>
            {text.exercise.steps.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}

function Stage({ id, work, name, allowed, allow }: { id: string; work: Work; name: string } & Pick<Props, 'allowed' | 'allow'>) {
  const online = useOnline();
  const embed = embedFor(work.url);
  const site = embed?.site ?? siteOf(work.url);
  const showing = embed !== null && online && allowed.includes(embed.site);
  const [loaded, onLoad] = useLoaded(showing);
  const open = (
    <a href={work.url} target="_blank" rel="noopener noreferrer">
      {t('openOn', { site })}
    </a>
  );
  if (showing)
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
          onLoad={onLoad}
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
            <p>
              {t('visit', { site })} {work.nude && <strong>{t('nude')}</strong>}
            </p>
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
