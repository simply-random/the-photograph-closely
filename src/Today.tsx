import { useEffect, useRef, useState, type Ref } from 'react';
import type { Site } from './embed';
import { guideFor, turnFor } from './guides';
import { t } from './i18n';
import { Quiet } from './Quiet';

interface Props {
  heading: Ref<HTMLHeadingElement>;
  allow: (site: Site) => void;
  alert?: string;
}

/** The app opens here: the quiet page of whoever's day it is. */
export function Today({ heading, allow, alert }: Props) {
  const [date, setDate] = useState(() => new Date());
  const guide = guideFor(date);
  const started = useRef(false);
  // An installed app can stay open for days. Move on when it comes back, unless the reader is in the middle of this one.
  useEffect(() => {
    const onShow = () => {
      if (!document.hidden && !started.current) setDate(new Date());
    };
    document.addEventListener('visibilitychange', onShow);
    return () => document.removeEventListener('visibilitychange', onShow);
  }, []);
  return (
    <Quiet
      key={`${guide.id} ${turnFor(guide, date)}`}
      heading={heading}
      guide={guide}
      allow={allow}
      label={t('today')}
      alert={alert}
      onStart={() => (started.current = true)}
    />
  );
}
