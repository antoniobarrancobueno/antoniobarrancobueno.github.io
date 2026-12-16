import { useLayoutEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { identity } from '../content';
import './Opening.css';

const duration = 3000;
const exitDuration = 350;
const focusDuration = 2200;

function Lens() {
  return (
    <svg className="opening-lens" viewBox="-200 -200 400 400" fill="none">
      <defs>
        <linearGradient id="rim" x2="1" y2="1">
          <stop stopColor="#f3d9a0" />
          <stop offset=".35" stopColor="#5e573e" />
          <stop offset=".65" stopColor="#afa080" />
          <stop offset="1" stopColor="#353325" />
        </linearGradient>
        <radialGradient id="optic" cx=".28" cy=".2" r=".9">
          <stop stopColor="#4a5142" />
          <stop offset=".28" stopColor="#242e21" />
          <stop offset=".75" stopColor="#10130f" />
          <stop offset="1" stopColor="#353928" />
        </radialGradient>
        <linearGradient id="blade" x2="1" y2=".5">
          <stop stopColor="#171c14" />
          <stop offset="1" stopColor="#444936" />
        </linearGradient>
        <clipPath id="iris"><circle r="111" /></clipPath>
        <path id="name-arc" d="M-132 0a132 132 0 0 1 264 0" />
        <path id="role-arc" d="M-140 0a140 140 0 0 0 280 0" />
      </defs>
      <circle r="183" stroke="#dacaa6" opacity=".22" />
      <circle r="183" pathLength="100" stroke="#efbc72" strokeWidth="1.5" strokeDasharray="100" transform="rotate(-90)" className="opening-arc" />
      <circle r="161" fill="#171a13" stroke="url(#rim)" />
      <circle r="156" stroke="#070906" strokeWidth="6" />
      <g className="opening-scale" stroke="#cec4a6">
        {Array.from({ length: 120 }, (_, i) => (
          <path key={i} d={i % 5 ? 'M0 -175v4' : 'M0 -175v10'} opacity={i % 5 ? .45 : .95} transform={`rotate(${i * 3})`} />
        ))}
      </g>
      <path d="M-4 -194H4L0 -187Z" fill="#efbc72" />
      <g className="opening-engraving">
        <text><textPath href="#name-arc" startOffset="50%">{identity.name}</textPath></text>
        <text><textPath href="#role-arc" startOffset="50%">{identity.role}</textPath></text>
        <circle cx="-135" r="2" /><circle cx="135" r="2" />
      </g>
      <circle r="119" stroke="#625e46" />
      <circle r="115" stroke="url(#rim)" strokeWidth="2" />
      <circle r="111" fill="url(#optic)" />
      <g clipPath="url(#iris)">
        <g className="opening-blades" stroke="#b4ae8c" strokeOpacity=".36" strokeWidth=".65" fill="url(#blade)">
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} transform={`rotate(${40*i})`} d="M-29 -77 Q57 -94 137 8 L155 -137 L-142 -147 Q-66 -123 -29 -77Z" />
          ))}
        </g>
        <ellipse cx="-28" cy="-66" rx="60" ry="17" transform="rotate(-21)" fill="#f3ecd0" opacity=".06" />
        <circle cx="51" cy="48" r="11" fill="#ffb965" opacity=".12" />
      </g>
    </svg>
  );
}

export function Opening({ onDismiss }: { onDismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const readout = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    const start = performance.now();
    let frame = window.requestAnimationFrame(update);
    function update(now: number) {
      const elapsed = Math.max(0, Math.min(1, (now - start) / focusDuration));
      if (readout.current) readout.current.textContent = Math.round(elapsed * 100) + '%';
      if (elapsed < 1) frame = window.requestAnimationFrame(update);
    }
    const timer = window.setTimeout(onDismiss, duration - exitDuration);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      element.close();
    };
  }, [onDismiss]);

  return (
    <motion.dialog
      ref={dialog} className="opening" aria-label="Presentación audiovisual"
      onCancel={event => { event.preventDefault(); onDismiss(); }}
      exit={{ opacity: 0 }} transition={{ duration: exitDuration / 1000 }}
    >
      <div className="opening-stage" aria-hidden="true">
        <Lens />
        <div className="opening-brand">{identity.initials}<i>.</i></div>
        <span className="opening-readout" ref={readout}>0%</span>
      </div>
    </motion.dialog>
  );
}
