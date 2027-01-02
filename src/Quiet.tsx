import { useEffect, useRef, useState, type CSSProperties, type Ref } from 'react';
import { embedFor, type Site } from './embed';
import { namesIn, turnFor, type Guide, type GuideId } from './guides';
import { guideText, language, t } from './i18n';
import { useLoaded, useOnline } from './Person';
import { loadPhoto, removePhoto, savePhoto, shrink } from './photo';

const LOOK_SECONDS = 30;
/** How long the photograph is alone, with nothing to read or press. */
const ALONE_SECONDS = 10;
type Step = 'start' | 'look' | 'question' | 'answer' | 'yours';
interface Props {
  heading: Ref<HTMLHeadingElement>;
  guide: Guide & { id: GuideId };
  allow: (site: Site) => void;
  /** Small words above the name. */
  label?: string;
  /** Something the reader has to know first. */
  alert?: string;
  /** Called when the reader moves on from the first screen. */
  onStart?: () => void;
}

/** One photograph, one question, one thing to shoot. */
export function Quiet({ heading, guide, allow, label, alert, onStart }: Props) {
  const online = useOnline();
  const [step, setStep] = useState<Step>('start');
  const [loaded, onLoad] = useLoaded(online && step !== 'start');
  const [lit, setLit] = useState(false);
  const [photo, setPhoto] = useState('');
  const [problem, setProblem] = useState('');
  const words = useRef<HTMLDivElement>(null);

  // Chosen once, so the photograph never changes while someone is looking at it.
  const [turn] = useState(() => turnFor(guide, new Date()));
  const { url, ratio } = guide.quiet[turn];
  /** Each photograph asks for a different one of yours. The first keeps the plain name, which earlier versions used. */
  const mine = turn ? `${guide.id}-${turn + 1}` : guide.id;
  // The tests make sure that every one can be shown here.
  const { site, src, kind } = embedFor(url)!;
  const [name] = namesIn(guide, language());
  const text = guideText(guide.id).quiet[turn];

  useEffect(() => {
    loadPhoto(mine).then((p) => p && setPhoto(p), () => {});
  }, [mine]);
  // On a phone the browser's bars go away until the reader leaves the photograph. iPhones do not offer this.
  useEffect(
    () => () => {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    },
    [],
  );
  const alone = step === 'look' && loaded && !lit;
  useEffect(() => {
    if (!alone) return;
    const timer = setTimeout(() => setLit(true), ALONE_SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [alone]);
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
    onStart?.();
    setStep(next);
    requestAnimationFrame(() => words.current?.focus({ preventScroll: true }));
  };
  const look = () => {
    allow(site);
    if (matchMedia('(pointer: coarse)').matches) document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).catch(() => {});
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
    await savePhoto(mine, copy).catch(() => setProblem(t('quiet.notSaved')));
  };
  const remove = () =>
    removePhoto(mine).then(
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
    <a href="#/all" className="leave">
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
          {alert && <p className="alert">{alert}</p>}
          {label && <p className="small">{label}</p>}
          <h1 ref={heading} tabIndex={-1}>
            {name}
          </h1>
          <p>{text.start}</p>
          <div className="acts">
            <button type="button" className="go" disabled={!online} onClick={look}>
              {t('quiet.look')}
            </button>
            {beside}
          </div>
          <p className="small">{online ? t('visit', { site }) : t('offline')}</p>
        </div>
        {more}
      </main>
    );

  return (
    // Everything stays in place for screen readers. A tap, a key or keyboard focus brings it back into view.
    <main
      className="quiet"
      data-step={step}
      data-kind={kind}
      data-alone={alone || undefined}
      style={{ '--ratio': ratio } as CSSProperties}
      onClick={() => alone && setLit(true)}
      onKeyDown={(e) => alone && !e.repeat && setLit(true)}
      onFocus={(e) => alone && e.target.matches('a, button') && setLit(true)}
    >
      {back}
      <h1 className="unseen">{name}</h1>
      <div className="frames">
        <figure aria-busy={online && !loaded}>
          <div className="frame">
            {(online || loaded) && (
              <iframe
                src={src}
                title={`${name}, ${site}`}
                sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                allowFullScreen
                onLoad={onLoad}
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
        {(step === 'answer' || step === 'yours') && more}
      </div>
    </main>
  );
}
