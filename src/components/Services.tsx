import { Aperture, ScanLine } from 'lucide-react';
import { serviceGroups } from '../content';
import { FocusHeading } from './FocusHeading';

function Slate() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 10h18v9q0 2-2 2H5q-2 0-2-2Z" />
      <g><path d="M3 10V6h18v4ZM6 6l3 4m3-4 3 4m2-4 3 4" /></g>
    </svg>
  );
}

const icons = { idea: Aperture, production: Slate, social: ScanLine };

export function Services() {
  return (
    <section className="services-section" id="servicios">
      <div className="shell section">
        <FocusHeading as="h2" effect="rise" className="section-heading">Servicios</FocusHeading>
        <div className="service-cards">
          {serviceGroups.map(({ id, title, description }) => {
            const Icon = icons[id];
            return (
              <article className="service-card" data-service={id} key={id}>
                <Icon aria-hidden="true" />
                <FocusHeading as="h3" effect="roll">{title}</FocusHeading>
                <p>{description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
