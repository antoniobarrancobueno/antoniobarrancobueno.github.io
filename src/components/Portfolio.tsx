import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { categories, projects, type Category, type Project } from '../content';
import { asset } from '../media';
import { Modal } from './Modal';
import { PortfolioPublications } from './PortfolioPublications';
import { SectionTop } from './SectionTop';
import { SocialPost } from './SocialPost';
import { Video } from './Video';
import './Portfolio.css';

export function Portfolio() {
  const [filter, setFilter] = useState<Category | 'Todos'>('Todos');
  const [preview, setPreview] = useState<string>();
  const [selected, setSelected] = useState<Project>();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const visible = filter === 'Todos' ? projects : projects.filter((project) => project.categories.includes(filter));
  const index = visible.findIndex((project) => project.id === selected?.id);
  const gridLayout = visible.length >= 4 ? 'mosaic' : visible.length === 1 ? 'single' : 'pairs';

  return (
    <>
      <section className="work" id="proyectos">
        <div className="section shell">
          <SectionTop index="01" title="Portfolio audiovisual" />
          <div className="section-heading">
            <h2>Proyectos <em>seleccionados.</em></h2>
            <p>Explora cada pieza y su proceso. Las muestras gráficas están identificadas como ejemplos.</p>
          </div>
          <div className="filters" role="group" aria-label="Filtrar proyectos">
            {(['Todos', ...categories] as const).map((category) => <button key={category} type="button" className={`filter ${filter === category ? 'active' : ''}`} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}
          </div>
          <p className="sr-only" aria-live="polite">{visible.length} {visible.length === 1 ? 'proyecto' : 'proyectos'}</p>
          <motion.div className={`project-grid ${gridLayout}`} layout={!reduce}>
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((project, position) => {
                const previewSource = project.video ?? project.clips?.[0]?.file;
                const videoCount = (project.video ? 1 : 0) + (project.clips?.length ?? 0);
                const layout = project.featured ? 'featured' : position === 0 && project.format === 'vertical' ? 'lead-vertical' : '';
                return (
                  <motion.article key={project.id} className={`project-card ${project.format} ${layout}`} layout={!reduce} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: reduce ? 1 : 0 }} transition={reduce ? { duration: 0 } : undefined}>
                    <button
                      type="button"
                      className="project-trigger"
                      onPointerEnter={(event) => {
                        if (!reduce && event.pointerType === 'mouse' && previewSource) setPreview(project.id);
                      }}
                      onPointerLeave={() => setPreview(undefined)}
                      onClick={() => { setPreview(undefined); setSelected(project); setOpen(true); }}
                    >
                      <div className="project-poster">
                        <img src={asset(project.cover)} alt={project.alt} loading="lazy" decoding="async" />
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
                        <span className="project-play" aria-hidden="true">{previewSource ? <Play size={18} /> : <ArrowUpRight size={18} />}</span>
                      </div>
                      <div className="project-caption"><div><p>{project.sector || project.categories[0]}</p><h3>{project.title}</h3></div><ArrowUpRight size={19} aria-hidden="true" /></div>
                    </button>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
          {visible.length === 0 && <p>No hay proyectos en esta categoría.</p>}
          <PortfolioPublications />
        </div>
      </section>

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
                  {open && selected.clips?.length ? (
                    <section>
                      <h3>Vídeos del proyecto</h3>
                      <div className="project-clips">
                        {selected.clips.map(({ title, file, poster, format }) => (
                          <figure key={file}><Video source={file} title={title} poster={poster} vertical={format === 'vertical'} /><figcaption>{title}</figcaption></figure>
                        ))}
                      </div>
                    </section>
                  ) : null}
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
    </>
  );
}
