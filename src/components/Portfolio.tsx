import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { categories, projects, type Category, type Project } from '../content';
import { asset } from '../media';
import { Modal } from './Modal';
import { SocialPost } from './SocialPost';
import { Video } from './Video';

export function Portfolio() {
  const [filter, setFilter] = useState<Category | 'Todos'>('Todos');
  const [preview, setPreview] = useState<string>();
  const [selected, setSelected] = useState<Project>();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const visible = filter === 'Todos' ? projects : projects.filter((project) => project.categories.includes(filter));
  const index = visible.findIndex((project) => project.id === selected?.id);

  return (
    <section className="section shell" id="proyectos">
      <div className="section-top"><span className="label"><span className="index">01 /</span> Portfolio audiovisual</span><ArrowDownRight size={19} /></div>
      <div className="section-heading">
        <h2>Proyectos <em>seleccionados.</em></h2>
        <p>Ejercicios audiovisuales de muestra para explorar formatos, géneros y maneras de contar una historia.</p>
      </div>
      <div className="filters" aria-label="Filtrar proyectos">
        {(['Todos', ...categories] as const).map((category) => <button key={category} type="button" className={`filter ${filter === category ? 'active' : ''}`} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}
      </div>
      <p className="sr-only" aria-live="polite">{visible.length} {visible.length === 1 ? 'proyecto' : 'proyectos'}</p>
      <motion.div className="project-grid" layout={!reduce}>
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <motion.article key={project.id} className={`project-card ${project.format}`} layout={!reduce} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: reduce ? 1 : 0 }} transition={reduce ? { duration: 0 } : undefined}>
              <button
                type="button"
                className="project-trigger"
                onPointerEnter={(event) => {
                  if (!reduce && event.pointerType === 'mouse' && project.video) setPreview(project.id);
                }}
                onPointerLeave={() => setPreview(undefined)}
                onClick={() => { setPreview(undefined); setSelected(project); setOpen(true); }}
              >
                <div className="project-poster">
                  <img src={asset(project.cover)} alt={project.alt} loading="lazy" decoding="async" />
                  {preview === project.id && project.video && (
                    <video
                      className="project-preview"
                      src={asset(project.video)}
                      aria-hidden="true"
                      muted
                      autoPlay
                      loop
                      playsInline
                      onPlaying={(event) => event.currentTarget.classList.add('is-playing')}
                    />
                  )}
                  {project.demo && <span className="project-tag">Demostración</span>}
                  <span className="project-ratio">{project.format === 'vertical' ? '9:16' : '16:9'}</span>
                  <span className="project-play" aria-hidden="true">{project.video ? <Play size={19} /> : <ArrowUpRight size={19} />}</span>
                </div>
                <div className="project-caption"><div><p>{project.sector || project.categories[0]}</p><h3>{project.title}</h3></div><ArrowUpRight size={21} /></div>
              </button>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      {visible.length === 0 && <p>No hay proyectos en esta categoría.</p>}

      <Modal open={open} onClose={() => setOpen(false)} title={selected?.title || 'Proyecto'} className="project-modal">
        {selected && (
          <>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={selected.id} className="project-detail" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: reduce ? 1 : 0 }} transition={{ duration: reduce ? 0 : 0.18 }}>
                {open && selected.video ? <Video source={selected.video} poster={selected.cover} title={selected.title} vertical={selected.format === 'vertical'} /> : <img className="detail-cover" src={asset(selected.cover)} alt={selected.alt} />}
                <div className="detail-copy">
                  {selected.demo && <span className="tag">Proyecto de demostración</span>}
                  {selected.description && <p className="detail-description">{selected.description}</p>}
                  {selected.clientLogo && <img className="client-logo" src={asset(selected.clientLogo)} alt={selected.client || 'Logotipo del cliente'} />}
                  <dl className="project-facts">
                    {([
                      ['Cliente', selected.client], ['Sector', selected.sector], ['Fecha', selected.date],
                      ['Necesidad inicial', selected.need], ['Objetivos', selected.objectives], ['Propuesta creativa', selected.proposal],
                      ['Proceso de trabajo', selected.workflow], ['Servicios realizados', selected.services?.join(' · ')],
                    ] as const).filter(([, value]) => value).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
                  </dl>
                  {selected.photos?.length ? <div className="project-photos">{selected.photos.map(({ src, alt }) => <img key={src} src={asset(src)} alt={alt} loading="lazy" />)}</div> : null}
                  {selected.publications?.length ? <section><h3>Publicaciones originales</h3><div className="social-grid">{selected.publications.map((publication) => <SocialPost key={publication.url} publication={publication} />)}</div></section> : null}
                  {selected.metrics?.length ? <section><h3>Resultados</h3><dl className="metrics">{selected.metrics.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section> : null}
                  {selected.testimonial && <figure className="testimonial"><blockquote>{selected.testimonial.quote}</blockquote><figcaption>{selected.testimonial.attribution}</figcaption></figure>}
                </div>
              </motion.div>
            </AnimatePresence>
            <nav className="project-navigation" aria-label="Navegar entre proyectos">
              <button className="text-link" type="button" disabled={index <= 0} onClick={() => setSelected(visible[index - 1])}><ArrowLeft size={17} /> Anterior</button>
              <span>{index + 1} / {visible.length}</span>
              <button className="text-link" type="button" disabled={index >= visible.length - 1} onClick={() => setSelected(visible[index + 1])}>Siguiente <ArrowRight size={17} /></button>
            </nav>
          </>
        )}
      </Modal>
    </section>
  );
}
