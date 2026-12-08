import { useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { identity } from '../content';
import './Opening.css';

const countdownDuration = 1850;
const exitDuration = 0.35;
const openingDuration = 3000 - exitDuration * 1000;
const ticks = Array.from({ length: 100 }, (_, index) => ({
  angle: index * 3.6,
  color: `hsl(${30 + index * 0.53} 86% 66%)`,
}));
const blades = Array.from({ length: 8 }, (_, index) => index * 45);
const glassShape = '200,102 269,131 298,200 269,269 200,298 131,269 102,200 131,131';

function Lens({ progress }: { progress: number }) {
  const aperture = 0.05 + progress * 0.0095;

  return (
    <svg className="opening-lens" viewBox="0 0 400 400">
      <defs>
        <linearGradient id="opening-metal" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#879076" />
          <stop offset=".46" stopColor="#272e23" />
          <stop offset=".8" stopColor="#616c57" />
          <stop offset="1" stopColor="#171c14" />
        </linearGradient>
        <linearGradient id="opening-glass" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#ffd99e" />
          <stop offset=".47" stopColor="#e67f5d" />
          <stop offset="1" stopColor="#53635c" />
        </linearGradient>
        <clipPath id="opening-iris"><circle cx="200" cy="200" r="115" /></clipPath>
        <clipPath id="opening-octagon"><polygon points={glassShape} /></clipPath>
      </defs>
      {ticks.map(({ angle, color }, index) => (
        <line key={angle} x1="200" x2="200" y1="8" y2="27"
          transform={`rotate(${angle} 200 200)`} stroke={index < progress ? color : '#303729'} strokeWidth="2.8" />
      ))}
      <circle cx="200" cy="200" r="151" fill="#141911" stroke="url(#opening-metal)" strokeWidth="12" />
      <circle cx="200" cy="200" r="139" fill="none" stroke="#828977" strokeWidth="8" strokeDasharray="1.5 10.63" opacity=".66" />
      <circle cx="200" cy="200" r="116" fill="#1c251a" />
      <g clipPath="url(#opening-iris)">
        <g transform={`rotate(${progress * 0.46 - 34} 200 200)`}>
          {blades.map((angle, index) => (
            <path key={angle} d="M200 84 A116 116 0 0 1 282 118 L200 200 Z"
              transform={`rotate(${angle} 200 200)`} fill={index % 2 ? '#20291c' : '#1a2217'}
              stroke="#54604e" strokeWidth="1.15" />
          ))}
        </g>
        <g transform={`translate(200 200) scale(${aperture}) translate(-200 -200)`} clipPath="url(#opening-octagon)">
          <polygon points={glassShape} fill="url(#opening-glass)" />
          <g fill="#ffe2b7" opacity=".39">
            <circle cx="173" cy="145" r="18" /><circle cx="246" cy="165" r="13" />
            <circle cx="174" cy="215" r="19" /><circle cx="205" cy="188" r="8" />
            <circle cx="239" cy="247" r="13" /><circle cx="180" cy="247" r="8" />
          </g>
          <polygon className="opening-iris-flash" points={glassShape} fill="var(--paper)" />
        </g>
        <ellipse cx="153" cy="148" rx="53" ry="19" transform="rotate(-35 153 148)" fill="#d2dec2" opacity=".12" />
      </g>
      <circle cx="200" cy="200" r="117" fill="none" stroke="#d8ae6d" strokeWidth="1.9" />
    </svg>
  );
}

export function Opening({ onDismiss }: { onDismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [progress, setProgress] = useState(0);

  useLayoutEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();

    const start = performance.now();
    let frame = window.requestAnimationFrame(update);

    function update(now: number) {
      const elapsed = Math.min(1, (now - start) / countdownDuration);
      const eased = elapsed * elapsed * (3 - 2 * elapsed);
      setProgress(elapsed === 1 ? 100 : Math.min(99, Math.round(eased * 100)));
      if (elapsed < 1) frame = window.requestAnimationFrame(update);
    }

    const timer = window.setTimeout(onDismiss, openingDuration);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      element.close();
    };
  }, [onDismiss]);

  return (
    <motion.dialog
      ref={dialog}
      className="opening"
      data-reveal={progress === 100}
      aria-label="Presentación audiovisual"
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
      exit={{ opacity: 0 }}
      transition={{ duration: exitDuration }}
    >
      <div className="opening-stage" aria-hidden="true">
        <Lens progress={progress} />
        <p className="opening-readout"><strong>{progress}%</strong><span>Cargando…</span></p>
      </div>
      <div className="opening-brand" aria-hidden="true">
        <span>{identity.initials}<i>.</i></span>
      </div>
    </motion.dialog>
  );
}
