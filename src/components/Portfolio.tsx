import { useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, CakeSlice, Coffee, CookingPot, Martini, SmilePlus, Trophy, Utensils, type LucideIcon } from 'lucide-react';
import { projects, type Project } from '../content';
import { secureUrl } from '../links';
import { asset } from '../media';
import { FocusHeading } from './FocusHeading';
import { Modal } from './Modal';
import { ProjectMediaCarousel } from './ProjectMediaCarousel';
import './Portfolio.css';
import './ProjectModal.css';

const projectActivities: Partial<Record<string, { label: string; icon: LucideIcon }>> = {
  'teja-roja': { label: 'Restaurante', icon: CookingPot },
  'real-jaen': { label: 'Club de fútbol', icon: Trophy },
  'capilla-21': { label: 'Gastroclub', icon: Martini },
  tamesis: { label: 'Cocina de autor', icon: Utensils },
  'la-cafetera': { label: 'Café y desayunos', icon: Coffee },
  julietta: { label: 'Café y repostería', icon: CakeSlice },
  'clinica-dental-gonzalez-orta': { label: 'Clínica dental', icon: SmilePlus },
};

export function Portfolio() {
  const [preview, setPreview] = useState<string>();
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
  const coverCount = projects.filter((project) => project.cover).length;
  const gridLayout = coverCount >= 4 ? 'mosaic' : coverCount === 1 ? 'single' : 'pairs';
  const clientUrl = selected?.clientUrl && secureUrl(selected.clientUrl);
  const nextProject = projects[index + 1];
  const hasMedia = Boolean(selected && (selected.video || selected.clips?.length || selected.photos?.length || selected.publications?.length));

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
          <div className={`project-grid ${gridLayout}`} onPointerLeave={() => setHoveredProject(undefined)}>
            {projects.map((project, position) => {
              const previewSource = project.video ?? project.clips?.[0]?.file;
              const videoCount = (project.video ? 1 : 0) + (project.clips?.length ?? 0);
              const layout = project.featured ? 'featured' : position === 0 && project.format === 'vertical' ? 'lead-vertical' : '';
              const activity = projectActivities[project.id];
              const ActivityIcon = activity?.icon;
              return (
                <article key={project.id} className={`project-card ${project.format} ${layout} ${project.cover ? '' : 'typographic'}`}>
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
                      if (!reduce && previewSource) setPreview(project.id);
                    }}
                    onPointerLeave={() => setPreview(undefined)}
                    onPointerDown={(event) => {
                      if (reduce || event.pointerType !== 'touch' || !event.isPrimary) return;
                      const button = event.currentTarget;
                      const bounds = button.getBoundingClientRect();
                      button.style.setProperty('--project-tap-x', `${event.clientX - bounds.left}px`);
                      button.style.setProperty('--project-tap-y', `${event.clientY - bounds.top}px`);
                      button.setAttribute('data-touch-flash', '');
                    }}
                    onPointerCancel={(event) => event.currentTarget.removeAttribute('data-touch-flash')}
                    onAnimationEnd={(event) => {
                      if (event.animationName === 'project-tap-flash') event.currentTarget.removeAttribute('data-touch-flash');
                    }}
                    onFocus={(event) => {
                      if (!event.currentTarget.matches(':focus-visible')) return;
                      setHoveredProject(undefined);
                      setFocusedProject(project.id);
                    }}
                    onBlur={() => setFocusedProject(undefined)}
                    onClick={(event) => {
                      opener.current = event.currentTarget;
                      setPreview(undefined);
                      setHoveredProject(undefined);
                      changeProject(project);
                      setOpen(true);
                    }}
                  >
                    {project.cover && <div className="project-poster">
                      <img src={asset(project.cover)} alt={project.alt ?? ''} loading="lazy" decoding="async" />
                      {preview === project.id && previewSource && (
                        <video
                          className="project-preview"
                          src={asset(previewSource)}
                          aria-hidden="true"
                          muted autoPlay loop playsInline
                          onPlaying={(event) => event.currentTarget.classList.add('is-playing')}
                        />
                      )}
                      {project.demo && <span className="project-tag">Ejemplo</span>}
                      {videoCount > 1 && <span className="project-count">{videoCount} vídeos</span>}
                    </div>}
                    <div className="project-caption">
                      {!project.cover && ActivityIcon && (
                        <span className="project-activity" aria-hidden="true"><ActivityIcon strokeWidth={1.15} /></span>
                      )}
                      <div>
                        <p>{activity?.label || project.sector || project.categories[0]}</p>
                        <h3 className={project.coverIncludesTitle ? 'sr-only' : undefined}>{project.title}</h3>
                        {project.coverIncludesTitle && <span className="project-caption-action">Ver proyecto</span>}
                      </div>
                      <ArrowUpRight size={19} aria-hidden="true" />
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
          {projects.length === 0 && <p>Aún no hay proyectos publicados.</p>}
        </div>
      </section>

      <Modal open={open} onClose={() => setOpen(false)} title={selected?.title || 'Proyecto'} titleId={titleId} returnFocus={opener} className={`project-modal${hasMedia ? '' : ' project-modal--summary'}`}>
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
                  <h2 id={titleId}>{selected.title}</h2>
                  {selected.location && <p className="project-location">{selected.location}</p>}
                </div>
                {open && hasMedia && <ProjectMediaCarousel key={selected.id} project={selected} />}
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
