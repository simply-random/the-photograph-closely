import { useEffect, useRef, useState, type CSSProperties, type Ref } from 'react';
import { embedFor, siteOf, type Site } from './embed';
import { namesIn, type Guide, type GuideId } from './guides';
import { guideText, language, t } from './i18n';
import { useOnline } from './Person';
import { loadPhoto, removePhoto, savePhoto, shrink } from './photo';

const LOOK_SECONDS = 30;
type Step = 'start' | 'look' | 'question' | 'answer' | 'yours';
interface Props {
  heading: Ref<HTMLHeadingElement>;
  guide: Guide & { id: GuideId };
  allow: (site: Site) => void;
}

/** One photograph, one question, one thing to shoot. */
export function Quiet({ heading, guide, allow }: Props) {
  const online = useOnline();
  const [step, setStep] = useState<Step>('start');
  const [loaded, setLoaded] = useState(false);
  const [photo, setPhoto] = useState('');
  const [problem, setProblem] = useState('');
  const words = useRef<HTMLDivElement>(null);

  const { url, ratio } = guide.quiet;
  const embed = embedFor(url);
  const site = embed?.site ?? siteOf(url);
  const [name] = namesIn(guide, language());
  const text = guideText(guide.id).quiet;

  useEffect(() => {
    loadPhoto(guide.id).then((p) => p && setPhoto(p), () => {});
  }, [guide.id]);
  // The time to look starts when the photograph is there, not when it was asked for.
  useEffect(() => {
    if (step !== 'look' || !loaded) return;
    const timer = setTimeout(() => setStep('question'), LOOK_SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [step, loaded]);
  // Under a tall photograph the words could appear off screen.
  useEffect(() => {
    if (step === 'start' || step === 'look') return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    words.current?.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
  }, [step]);

  /** The button just pressed disappears, so keep keyboard and screen reader users in place. */
  const go = (next: Step) => {
    setProblem('');
    setStep(next);
    requestAnimationFrame(() => words.current?.focus({ preventScroll: true }));
  };
  const look = () => {
    if (embed) allow(embed.site);
    go('look');
  };

  const pick = async (file: File | undefined) => {
    if (!file) return;
    let copy: string;
    try {
      copy = await shrink(file);
    } catch {
      return setProblem(t('quiet.bad'));
    }
    setPhoto(copy);
    go('yours');
    await savePhoto(guide.id, copy).catch(() => setProblem(t('quiet.notSaved')));
  };
  const remove = () =>
    removePhoto(guide.id).then(
      () => (setPhoto(''), go('answer')),
      () => setProblem(t('quiet.notRemoved')),
    );

  const picker = (label: string, main: boolean) => (
    <label className={main ? 'button go' : 'button'}>
      {label}
      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          void pick(e.target.files?.[0]);
          e.target.value = '';
        }}
      />
    </label>
  );
  const beside = photo && (
    <button type="button" onClick={() => go('yours')}>
      {t('quiet.beside')}
    </button>
  );
  const back = (
    <a href="#/" className="leave">
      {t('all')}
    </a>
  );
  const more = (
    <a href={`#/${guide.id}/more`} className="leave">
      {t('quiet.more')}
    </a>
  );

  if (step === 'start')
    return (
      <main className="quiet start">
        {back}
        <div>
          <h1 ref={heading} tabIndex={-1}>
            {name}
          </h1>
          <p>{text.start}</p>
          <div className="acts">
            {embed ? (
              <button type="button" className="go" disabled={!online} onClick={look}>
                {t('quiet.look')}
              </button>
            ) : (
              // The question waits here for when the reader comes back.
              <a className="button go" href={url} target="_blank" rel="noopener noreferrer" onClick={() => setTimeout(() => go('question'), 300)}>
                {t('quiet.look')}
              </a>
            )}
            {beside}
          </div>
          <p className="small">{!online ? t('offline') : t(embed ? 'visit' : 'opens', { site })}</p>
        </div>
        {more}
      </main>
    );

  return (
    <main className="quiet" data-step={step} data-site={embed?.site ?? 'away'} style={{ '--ratio': ratio } as CSSProperties}>
      {back}
      <h1 className="unseen">{name}</h1>
      <div className="frames">
        {embed && (
          <figure aria-busy={online && !loaded}>
            <div className="frame">
              {(online || loaded) && (
                <iframe
                  src={embed.src}
                  title={`${name}, ${site}`}
                  sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                  allowFullScreen
                  onLoad={() => setLoaded(true)}
                />
              )}
              {!loaded && (
                <p className="wait" role="status">
                  {online ? t('loading', { site }) : t('offline')}
                </p>
              )}
            </div>
            <figcaption>
              {name}.{' '}
              <a href={url} target="_blank" rel="noopener noreferrer">
                {t('openOn', { site })}
              </a>
            </figcaption>
          </figure>
        )}
        {step === 'yours' && photo && (
          <figure className="mine">
            <img src={photo} alt={t('quiet.yours')} />
            <figcaption>{t('quiet.you')}</figcaption>
          </figure>
        )}
      </div>
      <div className="words" ref={words} tabIndex={-1} aria-live="polite" key={step}>
        {step === 'look' && loaded && (
          <button type="button" className="plain" onClick={() => go('question')}>
            {t('quiet.looked')}
          </button>
        )}
        {step === 'question' && (
          <>
            <p className="big">{text.question}</p>
            <button type="button" onClick={() => go('answer')}>
              {t('quiet.tell')}
            </button>
          </>
        )}
        {step === 'answer' && (
          <>
            <p className="big">{text.answer}</p>
            <p>{text.shoot}</p>
            {beside || picker(t('quiet.add'), true)}
            {!photo && <p className="small">{t('quiet.stays')}</p>}
          </>
        )}
        {step === 'yours' && (
          <>
            <p className="big">{t('quiet.eye')}</p>
            <div className="acts">
              {picker(t('quiet.another'), false)}
              <button type="button" className="plain" onClick={remove}>
                {t('quiet.remove')}
              </button>
            </div>
          </>
        )}
        {problem && <p role="alert">{problem}</p>}
        {!embed && (
          <a href={url} target="_blank" rel="noopener noreferrer">
            {t('quiet.again')}
          </a>
        )}
        {(step === 'answer' || step === 'yours') && more}
      </div>
    </main>
  );
}
