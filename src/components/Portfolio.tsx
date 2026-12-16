import { useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects as clients, type Project } from '../content';
import { secureUrl } from '../links';
import { asset } from '../media';
import { pieceCount, projectMedia } from '../projectMedia';
import { ProjectArt } from './ProjectArt';
import { InstagramPreview } from './SocialPost';
import { FocusHeading } from './FocusHeading';
import { Modal } from './Modal';
import { ProjectMediaCarousel } from './ProjectMediaCarousel';
import './Portfolio.css';
import './ProjectModal.css';

const projects = clients.filter(project => pieceCount(project) > 0);
const collaborations = clients.filter(project => !pieceCount(project));
const activities: Record<string, string> = {
  'bar-recreo': 'Restaurante', 'limone-e-sale': 'Pizzería', 'teja-roja': 'Restaurante',
  'real-jaen': 'Club de fútbol', 'capilla-21': 'Gastroclub', tamesis: 'Cocina de autor', julietta: 'Café y repostería',
};

export function Portfolio() {
  const [hoveredProject, setHoveredProject] = useState<string>();
  const [focusedProject, setFocusedProject] = useState<string>();
  const [selected, setSelected] = useState<Project>();
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const opener = useRef<HTMLButtonElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const highlightedProject = open ? undefined : hoveredProject ?? focusedProject;
  const index = projects.findIndex((project) => project.id === selected?.id);
  const clientUrl = selected?.clientUrl && secureUrl(selected.clientUrl);
  const nextProject = projects[index + 1];
  function changeProject(project: Project) {
    setSelected(project);
    scroll.current?.scrollTo({ top: 0, behavior: 'instant' });
    scroll.current?.closest('dialog')?.querySelector<HTMLButtonElement>(':scope > button')?.focus({ preventScroll: true });
  }

  return (
    <>
      <section className="work" id="proyectos">
        <div className="section shell">
          <FocusHeading as="h2" effect="wipe" className="section-heading">Proyectos <em>seleccionados.</em></FocusHeading>
          <div className="project-grid" onPointerLeave={() => setHoveredProject(undefined)}>
            {projects.map((project, position) => {
              const { cover, preview } = projectMedia(project);
              const count = pieceCount(project);
              const active = !reduce && !open && hoveredProject === project.id;
              const reel = project.publications?.find(post => post.url.includes('/reel/'));
              return (
                <article key={project.id} data-project={project.id}
                  className={`project-card ${position < 2 ? 'featured' : ''} ${project.format}`}>
                  <AnimatePresence>
                    {highlightedProject === project.id && (
                      <motion.span
                        key="highlight"
                        aria-hidden="true"
                        className="project-highlight"
                        layoutId={reduce ? undefined : `${titleId}-highlight`}
                        initial={reduce ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={reduce ? { duration: 0 } : {
                          opacity: { duration: 0.14 },
                          layout: { duration: 0.24, ease: [0.2, 0.7, 0.2, 1] },
                        }}
                      />
                    )}
                  </AnimatePresence>
                  <button
                    type="button"
                    className="project-trigger"
                    onPointerEnter={(event) => {
                      if (event.pointerType !== 'mouse') return;
                      setHoveredProject(project.id);
                    }}
                    onPointerLeave={() => setHoveredProject(undefined)}
                    onFocus={(event) => {
                      if (!event.currentTarget.matches(':focus-visible')) return;
                      setHoveredProject(undefined);
                      setFocusedProject(project.id);
                    }}
                    onBlur={() => setFocusedProject(undefined)}
                    onClick={(event) => {
                      opener.current = event.currentTarget;
                      setHoveredProject(undefined);
                      changeProject(project);
                      setOpen(true);
                    }}
                  >
                    {cover ? <img className="project-cover" src={cover} alt={project.alt ?? ''} loading="lazy" />
                      : <ProjectArt id={project.id} />}
                    {active && preview && (
                      <video className="project-preview" src={preview} aria-hidden="true" muted autoPlay loop playsInline
                        onPlaying={event => event.currentTarget.classList.add('is-playing')} />
                    )}
                    <div className="project-caption">
                      <span className="project-category">{activities[project.id] ?? project.sector}</span>
                      <ArrowUpRight size={20} aria-hidden="true" />
                      <h3>{project.title}</h3>
                      <span className="project-count">{count} {count === 1 ? 'pieza' : 'piezas'}</span>
                    </div>
                  </button>
                  {active && !preview && reel && <InstagramPreview post={reel} />}
                </article>
              );
            })}
          </div>
          {collaborations.length > 0 && (
            <div className="collaborations">
              <h3 className="label">Otras colaboraciones</h3>
              <ul>{collaborations.map(project => <li key={project.id}>{project.title}</li>)}</ul>
            </div>
          )}
        </div>
      </section>

      <Modal open={open} onClose={() => setOpen(false)} title={selected?.title || 'Proyecto'} titleId={titleId} returnFocus={opener} className="project-modal">
        {selected && (
          <>
            <div className="project-modal-scroll" ref={scroll}>
              <div className="project-modal-layout">
                <div className="project-hero">
                  <p className="label">
                    {selected.categories[0] === 'Contenido para redes sociales' ? (
                      <>Contenido para redes<span className="project-category-wide"> sociales</span></>
                    ) : selected.categories[0] || selected.sector}
                  </p>
                  <h2 key={selected.id} id={titleId}>{selected.title}</h2>
                  {selected.location && <p className="project-location">{selected.location}</p>}
                </div>
                {open && <ProjectMediaCarousel key={selected.id} project={selected} />}
                <div className="detail-copy">
                  {selected.demo && <span className="tag">Proyecto de demostración</span>}
                  {selected.description && <p className="detail-description">{selected.description}</p>}
                  {selected.clientLogo && <img className="client-logo" src={asset(selected.clientLogo)} alt={selected.client || 'Logotipo del cliente'} />}
                  <dl className="project-facts">
                    {selected.client && <div><dt>Cliente</dt><dd>{clientUrl ? <a href={clientUrl} target="_blank" rel="noreferrer">{selected.client} <ArrowUpRight size={13} aria-hidden="true" /></a> : selected.client}</dd></div>}
                    {([
                      ['Sector', selected.sector], ['Año', selected.date?.match(/\b\d{4}\b/)?.[0] ?? selected.date],
                      ['Servicio', selected.services?.join(' · ')],
                      ['Necesidad inicial', selected.need], ['Objetivos', selected.objectives], ['Propuesta creativa', selected.proposal],
                      ['Proceso de trabajo', selected.workflow],
                    ] as const).filter(([, value]) => value).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
                  </dl>
                  {selected.metrics?.length ? <section><h3>Resultados</h3><dl className="metrics">{selected.metrics.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section> : null}
                  {selected.testimonial && <figure className="testimonial"><blockquote>{selected.testimonial.quote}</blockquote><figcaption>{selected.testimonial.attribution}</figcaption></figure>}
                </div>
                {projects.length > 1 && <p className="label project-number">Proyecto {index + 1} de {projects.length}</p>}
              </div>
            </div>
            {projects.length > 1 && (
              <nav className="project-navigation" aria-label="Navegar entre proyectos">
                <button className="text-link" type="button" aria-label="Proyecto anterior" disabled={index <= 0} onClick={() => changeProject(projects[index - 1])}>
                  <ArrowLeft size={17} aria-hidden="true" />
                  <span className="project-nav-wide">Proyecto anterior</span><span className="project-nav-compact">Anterior</span>
                </button>
                <button className="text-link" type="button" aria-label={nextProject ? `Siguiente: ${nextProject.title}` : 'Proyecto siguiente'} disabled={!nextProject} onClick={() => changeProject(nextProject)}>
                  <span className="project-nav-wide">{nextProject ? `Siguiente: ${nextProject.title}` : 'Proyecto siguiente'}</span><span className="project-nav-compact">Siguiente</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </nav>
            )}
          </>
        )}
      </Modal>
    </>
  );
}
