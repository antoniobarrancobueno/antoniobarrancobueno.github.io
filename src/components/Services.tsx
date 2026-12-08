import { Aperture, Clapperboard, ScanLine } from 'lucide-react';
import { serviceGroups } from '../content';

const serviceIcons = { idea: Aperture, production: Clapperboard, social: ScanLine };

export function Services() {
  return (
    <section className="services-section" id="servicios">
      <div className="shell section">
        <h2 className="section-heading">Servicios</h2>
        <div className="service-cards">
          {serviceGroups.map(({ id, title, description }) => {
            const Icon = serviceIcons[id];
            return (
              <article className="service-card" key={id}>
                <Icon size={28} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
