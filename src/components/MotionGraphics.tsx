import { motion, useReducedMotion } from 'framer-motion';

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

export function StageDiagram({ stage }: { stage: number }) {
  const reduce = useReducedMotion();
  return <svg className="stage-diagram" viewBox="0 0 160 130" aria-hidden="true">
    <path d="M15 66h130M80 10v110" stroke="currentColor" opacity=".25" strokeDasharray="3 4" />
    <motion.path d={diagrams[stage]} initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduce ? 0 : .55 }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>;
}
