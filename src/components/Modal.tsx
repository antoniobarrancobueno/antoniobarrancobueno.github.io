import { useEffect, useRef, type KeyboardEvent, type ReactNode, type RefObject } from 'react';
import { X } from 'lucide-react';

export function Modal({ open, onClose, title, titleId, returnFocus, className = '', children }: {
  open: boolean; onClose: () => void; title: string; titleId?: string;
  returnFocus?: RefObject<HTMLElement | null>; className?: string; children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element || !open) return;
    const trigger = returnFocus?.current ?? document.activeElement;
    const origin = returnFocus?.current?.getBoundingClientRect();
    element.showModal();
    if (origin && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const bounds = element.getBoundingClientRect();
      const dx = origin.left + origin.width / 2 - (bounds.left + bounds.width / 2);
      const dy = origin.top + origin.height / 2 - (bounds.top + bounds.height / 2);
      const from = Math.min(1, origin.width / bounds.width, origin.height / bounds.height);
      element.animate([
        { translate: `${dx}px ${dy}px`, scale: from },
        { translate: '0px 0px', scale: 1 },
      ], { duration: 460, easing: 'cubic-bezier(.2,.7,.2,1)' });
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [open, returnFocus]);

  function trapFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'Tab' || event.defaultPrevented) return;
    const stops = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(
      'button:not(:disabled), a[href], iframe, video[controls], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]',
    )).filter((node) => node.tabIndex >= 0 && !node.closest('[inert]') && node.getClientRects().length > 0);
    const first = stops[0];
    const last = stops.at(-1);
    const target = event.shiftKey && document.activeElement === first ? last
      : !event.shiftKey && document.activeElement === last ? first : undefined;
    if (!target) return;
    event.preventDefault();
    target.focus();
  }

  const close = <button className="icon-button" type="button" aria-label="Cerrar ventana" autoFocus onClick={onClose}><X size={21} aria-hidden="true" /></button>;

  return (
    <dialog
      className={`modal ${className}`}
      ref={dialog}
      role={titleId ? 'dialog' : undefined}
      aria-modal={titleId ? true : undefined}
      aria-labelledby={titleId}
      aria-label={titleId ? undefined : title}
      onKeyDown={titleId ? trapFocus : undefined}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
      }}
    >
      {titleId ? close : <div className="modal-top"><h2>{title}</h2>{close}</div>}
      {children}
    </dialog>
  );
}
