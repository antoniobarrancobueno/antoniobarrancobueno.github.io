import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Aperture, Clapperboard, Plus, ScanLine } from 'lucide-react';
import { processGroups, processStages, serviceGroups } from '../content';
import { StageDiagram } from './MotionGraphics';
import { SectionTop } from './SectionTop';

const serviceIcons = { idea: Aperture, production: Clapperboard, social: ScanLine };

function Process() {
  const [active, setActive] = useState<number>();
  const reduce = useReducedMotion();

  return (
    <div className="process" id="proceso">
      <ol className="process-steps" aria-label="Proceso creativo">
        {processGroups.map(({ title, summary }, index) => (
          <li key={title}>
            <button type="button" className="process-trigger" aria-expanded={active === index} aria-controls="detalle-proceso" onClick={() => setActive(active === index ? undefined : index)}>
              <span className="label">{String(index + 1).padStart(2, '0')}</span>
              <strong>{title}</strong>
              <span className="process-summary">{summary}</span>
              <Plus className="process-indicator" size={16} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ol>
      <div id="detalle-proceso" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {active !== undefined && (
            <motion.div
              key={active}
              className="process-panel"
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: reduce ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.18 }}
            >
              {processGroups[active].stages.map((index) => (
                <article key={index}>
                  <StageDiagram stage={index} />
                  <div><h3>{processStages[index].title}</h3><p>{processStages[index].text}</p></div>
                </article>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section className="services-section" id="servicios">
      <div className="shell section">
        <SectionTop index="03" title="Servicios y proceso" />
        <h2>De la idea <em>a la pantalla.</em></h2>
        <div className="service-cards">
          {serviceGroups.map(({ id, title, summary, services }) => {
            const Icon = serviceIcons[id];
            return (
              <article className="service-card" key={id}>
                <Icon size={28} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{summary}</p>
                {services.map(({ title, description }) => (
                  <details key={title} className="accordion service-item">
                    <summary><span>{title}</span><Plus size={15} aria-hidden="true" /></summary>
                    <div className="accordion-body"><p>{description}</p></div>
                  </details>
                ))}
              </article>
            );
          })}
        </div>
        <Process />
      </div>
    </section>
  );
}
