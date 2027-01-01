import { useEffect, useId, useRef, type ReactNode } from 'react';
import { t } from './i18n';

interface Props {
  title: string;
  onClose: () => void;
  /** Gets a function that closes the dialog and puts focus back where it was. */
  children: (close: () => void) => ReactNode;
}

/** Open for as long as it is rendered. Tapping outside does nothing, so typed text isn't lost. */
export function Modal({ title, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    if (ref.current && !ref.current.open) ref.current.showModal();
  }, []);
  const close = () => ref.current?.close();
  return (
    <dialog ref={ref} aria-labelledby={id} onClose={onClose}>
      <div className="split">
        <h2 id={id}>{title}</h2>
        <button type="button" className="plain" onClick={close}>
          {t('close')}
        </button>
      </div>
      {children(close)}
    </dialog>
  );
}
