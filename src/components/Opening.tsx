import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Aperture, ArrowRight } from 'lucide-react';
import { identity } from '../content';

export function Opening({ onDismiss }: { onDismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    const timer = window.setTimeout(onDismiss, 2800);
    return () => {
      window.clearTimeout(timer);
      element.close();
    };
  }, [onDismiss]);

  return (
    <motion.dialog
      ref={dialog}
      className="opening"
      aria-label="Presentación audiovisual"
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="opening-content">
        <div className="opening-frame">
          <div className="opening-slate label"><span><i aria-hidden="true" /> Rodaje</span><span>16:9</span></div>
          <Aperture className="opening-aperture" strokeWidth={0.75} aria-hidden="true" />
          <div className="opening-mark">
            <strong>{identity.initials}<i>.</i></strong>
            <p className="label">{identity.role}</p>
          </div>
          <div className="opening-stages label"><span>Idea</span><span>Rodaje</span><span>Montaje</span></div>
        </div>
        <button type="button" className="opening-skip" onClick={onDismiss}>
          Saltar intro <ArrowRight size={15} />
        </button>
      </div>
    </motion.dialog>
  );
}
