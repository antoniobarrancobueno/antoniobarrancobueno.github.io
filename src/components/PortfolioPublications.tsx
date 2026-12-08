import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Camera, Pause, Play } from 'lucide-react';
import { projects, type Publication } from '../content';
import { secureUrl } from '../links';
import { asset } from '../media';
import { mixClientPublications } from '../publications';
import { SocialPost } from './SocialPost';

type CarouselPost = { publication: Publication; client: string; profile?: string };

function selectPosts() {
  const groups = new Map<string, CarouselPost[]>();
  const seen = new Set<string>();
  for (const project of projects) {
    if (!project.publications?.length) continue;
    const client = project.client || project.title;
    const profile = project.clientUrl ? secureUrl(project.clientUrl) : undefined;
    const key = profile || client;
    const group = groups.get(key) ?? [];
    for (const publication of project.publications) {
      if (seen.has(publication.url)) continue;
      seen.add(publication.url);
      group.push({ publication, client, profile });
    }
    groups.set(key, group);
  }

  return mixClientPublications([...groups.values()]);
}

export function PortfolioPublications({ projectOpen }: { projectOpen: boolean }) {
  const [posts] = useState(selectPosts);
  const [index, setIndex] = useState(0);
  const [rotation, setRotation] = useState<boolean>();
  const [hovered, setHovered] = useState(false);
  const [mobile, setMobile] = useState(() => window.matchMedia('(max-width: 600px)').matches);
  const region = useRef<HTMLDivElement>(null);
  const inView = useInView(region, { amount: 0.2 });
  const reduce = useReducedMotion();
  const canRotate = posts.length > 1;
  const rotating = mobile ? !reduce : rotation ?? !reduce;

  useEffect(() => {
    const query = window.matchMedia('(max-width: 600px)');
    const update = () => setMobile(query.matches);
    query.addEventListener('change', update);
    update();
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!canRotate || !rotating || !inView || (!mobile && hovered) || projectOpen) return;
    const timer = window.setTimeout(() => setIndex((index + 1) % posts.length), 5000);
    return () => window.clearTimeout(timer);
  }, [canRotate, rotating, inView, mobile, hovered, projectOpen, index, posts.length]);

  function pauseOnDesktop() {
    if (!mobile) setRotation(false);
  }

  function move(direction: number) {
    pauseOnDesktop();
    setIndex((current) => (current + posts.length + direction) % posts.length);
  }

  const visible = posts.slice(index, index + 3);
  const visibleCount = Math.min(3, posts.length);
  if (visible.length < visibleCount) visible.push(...posts.slice(0, visibleCount - visible.length));

  return (
    <div className="posts" id="publicaciones">
      <h3>Publicado por <em>los clientes.</em></h3>
      <p className="posts-note">{posts.length
        ? 'Piezas publicadas en redes y enlaces a los originales.'
        : 'Aquí aparecerán las publicaciones reales de cada proyecto y sus enlaces originales.'}</p>
      {posts.length ? (
        <div className={canRotate ? 'posts-layout has-navigation' : 'posts-layout'} ref={region} role="region" aria-label="Publicaciones en redes" aria-roledescription="carrusel">
          {canRotate && (
            <div className="posts-controls">
              <span className="label" aria-live={rotating ? 'off' : 'polite'}>{index + 1} de {posts.length}</span>
              <button type="button" className="icon-button posts-prev" aria-label="Publicación anterior" aria-controls="carrusel-publicaciones" onClick={() => move(-1)}><ArrowLeft size={18} /></button>
              {!mobile && <button type="button" className="icon-button" aria-label={rotating ? 'Pausar carrusel' : 'Reanudar carrusel'} aria-controls="carrusel-publicaciones" onClick={() => setRotation(!rotating)}>
                {rotating ? <Pause size={17} /> : <Play size={17} />}
              </button>}
              <button type="button" className="icon-button posts-next" aria-label="Publicación siguiente" aria-controls="carrusel-publicaciones" onClick={() => move(1)}><ArrowRight size={18} /></button>
            </div>
          )}
          <div
            className="posts-row posts-carousel"
            id="carrusel-publicaciones"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocusCapture={pauseOnDesktop}
            onPointerDownCapture={pauseOnDesktop}
          >
            {visible.map(({ publication, client, profile }) => (
              <div className="post-slide" key={publication.url}>
                <div className="post-client">
                  <strong>{client}</strong>
                  {profile && <a className="text-link" href={profile} target="_blank" rel="noreferrer">Ver perfil <ArrowUpRight size={14} /></a>}
                </div>
                <SocialPost publication={publication} />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="posts-row" role="region" aria-label="Publicaciones en redes" tabIndex={0}>
          {projects.slice(0, 4).map((project) => (
            <article className="post-example" key={project.id}>
              <header>
                <span className="post-icon"><Camera size={17} aria-hidden="true" /></span>
                <div><h4>{project.sector || project.title}</h4><small>Formato de publicación</small></div>
                <span className="post-tag">Ejemplo</span>
              </header>
              <img src={asset(project.publicationExampleCover ?? project.cover)} alt={project.alt} loading="lazy" decoding="async" />
              <p>{project.description}</p>
              <footer>Enlace original pendiente <ArrowUpRight size={14} aria-hidden="true" /></footer>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
