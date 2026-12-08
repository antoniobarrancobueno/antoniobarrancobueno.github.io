import { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { identity } from '../content';

const wave = [18, 30, 60, 42, 84, 55, 24, 39, 72, 94, 58, 36, 20, 50, 76, 43, 62, 27, 16, 37, 80, 53, 27, 16];

export function EditComposition({ enabled }: { enabled: boolean }) {
  const composition = useRef<HTMLDivElement>(null);
  const inView = useInView(composition, { amount: 0.15 });
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  return <div className="edit-composition" ref={composition} data-playing={enabled && inView && !reduce && !paused}>
    <div className="edit-meta label">
      <span aria-hidden="true"><i /> {identity.initials} / Motion study</span>
      <div className="edit-controls">
        <span aria-hidden="true">16:9</span>
        {!reduce && <button type="button" className="motion-toggle" onClick={() => setPaused(!paused)} aria-label={paused ? 'Reanudar animación de portada' : 'Pausar animación de portada'}>
          {paused ? <Play size={14} /> : <Pause size={14} />}
        </button>}
      </div>
    </div>
    <div className="edit-screen" aria-hidden="true">
      <svg viewBox="0 0 640 345" preserveAspectRatio="xMidYMid slice">
        <defs><pattern id="edit-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#fff" strokeOpacity=".17" /></pattern></defs>
        <rect width="640" height="345" fill="url(#edit-grid)" />
        <g className="edit-focus-rings" fill="none" stroke="var(--sage)" strokeOpacity=".75">
          <circle cx="320" cy="172" r="127" />
          <circle cx="320" cy="172" r="96" />
        </g>
        <path d="M60 172h520M320 25v296" stroke="var(--sage)" strokeOpacity=".65" />
        <g className="edit-aperture">
          <path d="M320 61c11 75 29 94 109 111-80 17-98 36-109 111-11-75-29-94-109-111 80-17 98-36 109-111Z" fill="var(--sage)" />
          <circle cx="320" cy="172" r="14" fill="var(--screen)" />
        </g>
        <path d="M44 75V46h29m494 0h29v29M44 269v29h29m494 0h29v-29" fill="none" stroke="#fff" strokeWidth="2" />
      </svg>
      <span className="edit-title">Frame<br /><em>by frame.</em></span>
    </div>
    <div className="edit-tracks" aria-hidden="true">
      <div className="track-label label">V1</div><div className="track-clips"><span>Idea</span><span>Guion</span><span>Acción</span><span>Edición</span></div>
      <div className="track-label label">A1</div><div className="waveform">{wave.map((height, index) => <i key={index} style={{ height: `${height}%`, animationDelay: `${-(index % 7) * .19}s` }} />)}</div>
      <div className="playhead" />
    </div>
  </div>;
}

const diagrams = [
  'M80 18l12 29 31 5-23 21 5 31-25-15-26 15 6-31-23-21 31-5z',
  'M29 90h102M39 78V60h16v18m18 0V45h16v33m18 0V27h16v51',
  'M24 28h48v30H24zm65 0h48v30H89zM24 75h48v30H24zm65 0h48v30H89z',
  'M47 22h66v88H47zm11 22h43M58 59h43M58 74h43M58 89h25',
  'M36 50V26h24m40 0h24v24m0 31v24h-24m-40 0H36V81m57-15a13 13 0 1 1-26 0 13 13 0 0 1 26 0z',
  'M23 39h114v20H23zm0 38h114v20H23zm48-38v20m28 18v20m-17-69v81',
  'M52 22h56v88H52zm11 11h34v52H63zm11 63h12m-13-49 14 9-14 9z',
  'M33 25v79h100M44 85l28-28 22 11 33-37m-13 0h13v13',
];

export function StageDiagram({ stage, onScroll = false }: { stage: number; onScroll?: boolean }) {
  const reduce = useReducedMotion();
  return <svg className="stage-diagram" viewBox="0 0 160 130" aria-hidden="true">
    <path d="M15 66h130M80 10v110" stroke="currentColor" opacity=".25" strokeDasharray="3 4" />
    <motion.path d={diagrams[stage]} initial={reduce ? false : { pathLength: 0 }} animate={onScroll ? undefined : { pathLength: 1 }} whileInView={onScroll ? { pathLength: 1 } : undefined} viewport={{ once: true, amount: 0.35 }} transition={{ duration: reduce ? 0 : .55 }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>;
}
