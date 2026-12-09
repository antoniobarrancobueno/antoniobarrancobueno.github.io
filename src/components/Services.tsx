import { Aperture, Clapperboard, ScanLine } from 'lucide-react';
import { serviceGroups } from '../content';
import { FocusHeading } from './FocusHeading';

const serviceIcons = { idea: Aperture, production: Clapperboard, social: ScanLine };
const serviceHeadingEffects = { idea: 'enter-left', production: 'fade', social: 'enter-right' } as const;

export function Services() {
  return (
    <section className="services-section" id="servicios">
      <div className="shell section">
        <FocusHeading as="h2" effect="rise" className="section-heading">Servicios</FocusHeading>
        <div className="service-cards">
          {serviceGroups.map(({ id, title, description }) => {
            const Icon = serviceIcons[id];
            return (
              <article className="service-card" key={id}>
                <Icon size={28} aria-hidden="true" />
                <FocusHeading as="h3" effect={serviceHeadingEffects[id]}>{title}</FocusHeading>
                <p>{description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
