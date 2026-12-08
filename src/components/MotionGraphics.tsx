import { identity } from '../content';
import { motion, useReducedMotion } from 'framer-motion';

const wave = [18, 30, 60, 42, 84, 55, 24, 39, 72, 94, 58, 36, 20, 50, 76, 43, 62, 27, 16, 37, 80, 53, 27, 16];

export function EditComposition() {
  const reduce = useReducedMotion();
  return <div className="edit-composition" aria-hidden="true">
    <div className="edit-meta label"><span><i /> {identity.initials} / Motion study</span><span>16:9</span></div>
    <div className="edit-screen">
      <svg viewBox="0 0 640 345" preserveAspectRatio="xMidYMid slice">
        <defs><pattern id="edit-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#fff" strokeOpacity=".17" /></pattern></defs>
        <rect width="640" height="345" fill="url(#edit-grid)" />
        <circle cx="319" cy="170" r="127" fill="none" stroke="#bfc6ff" strokeOpacity=".66" />
        <circle cx="319" cy="170" r="96" fill="none" stroke="#bfc6ff" strokeOpacity=".66" />
        <path d="M60 172h520M320 25v296" stroke="#bfc6ff" strokeOpacity=".66" />
        <motion.g initial={reduce ? false : { rotate: -26, scale: .8 }} animate={{ rotate: 0, scale: 1 }} transition={{ duration: reduce ? 0 : .95 }}>
          <path d="M320 61c11 75 29 94 109 111-80 17-98 36-109 111-11-75-29-94-109-111 80-17 98-36 109-111Z" fill="#eaff65" />
          <circle cx="320" cy="172" r="14" fill="#2823ae" />
        </motion.g>
        <path d="M44 75V46h29m494 0h29v29M44 269v29h29m494 0h29v-29" fill="none" stroke="#fff" strokeWidth="2" />
      </svg>
      <span className="edit-title">Frame<br /><em>by frame.</em></span>
    </div>
    <div className="edit-tracks">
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
