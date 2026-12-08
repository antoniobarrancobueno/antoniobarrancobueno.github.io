import { ArrowUpRight, Camera } from 'lucide-react';
import { projects } from '../content';
import { asset } from '../media';
import { SocialPost } from './SocialPost';

export function PortfolioPublications() {
  const publications = projects.flatMap((project) => project.publications ?? []).slice(0, 4);
  return (
    <div className="posts">
      <h3>Publicado por <em>los clientes.</em></h3>
      <p className="posts-note">{publications.length
        ? 'Piezas publicadas en redes y enlaces a los originales.'
        : 'Aquí aparecerán las publicaciones reales de cada proyecto y sus enlaces originales.'}</p>
      <div className="posts-row" role="region" aria-label="Publicaciones en redes" tabIndex={0}>
        {publications.length ? publications.map((publication) => (
          <SocialPost key={publication.url} publication={publication} />
        )) : projects.slice(0, 4).map((project) => (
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
    </div>
  );
}
