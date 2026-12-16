import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Aperture, Pause, Play, ScanLine } from 'lucide-react';
import { serviceGroups } from '../content';
import { asset } from '../media';
import { FocusHeading } from './FocusHeading';

function Slate() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 10h18v9q0 2-2 2H5q-2 0-2-2Z" />
      <g><path d="M3 10V6h18v4ZM6 6l3 4m3-4 3 4m2-4 3 4" /></g>
    </svg>
  );
}

const services = {
  idea: { Icon: Aperture, clip: 'guion' },
  production: { Icon: Slate, clip: 'edicion' },
  social: { Icon: ScanLine, clip: 'redes' },
};

export function Services() {
  const reduce = useReducedMotion();
  const [preview, setPreview] = useState<string>();
  const [pinned, setPinned] = useState<string>();
  return (
    <section className="services-section" id="servicios">
      <div className="shell section">
        <FocusHeading as="h2" effect="rise" className="section-heading">Servicios</FocusHeading>
        <div className="service-cards">
          {serviceGroups.map(({ id, title, description }) => {
            const { Icon, clip } = services[id];
            const active = (pinned ?? preview) === id;
            return (
              <article className="service-card" data-service={id} key={id}
                onPointerEnter={event => {
                  if (!reduce && event.pointerType === 'mouse') setPreview(id);
                }}
                onPointerLeave={() => setPreview(undefined)}>
                <Icon aria-hidden="true" />
                <FocusHeading as="h3" effect="roll">{title}</FocusHeading>
                <p>{description}</p>
                <button type="button" className="service-clip"
                  aria-label={`${active ? 'Pausar' : 'Reproducir'} fragmento de ${title}`}
                  onClick={() => { setPreview(undefined); setPinned(active ? undefined : id); }}>
                  <img loading="lazy" src={asset(`videos/${clip}.webp`)} alt="" />
                  {active && <video src={asset(`videos/${clip}.mp4`)} muted playsInline autoPlay loop aria-hidden="true" />}
                  {active ? <Pause size={15} /> : <Play size={15} />}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
