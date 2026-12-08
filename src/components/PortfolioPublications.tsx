import { useState } from 'react';
import { ArrowUpRight, Camera } from 'lucide-react';
import { projects, type Project, type Publication } from '../content';
import { secureUrl } from '../links';
import { asset } from '../media';
import { SocialPost } from './SocialPost';

function ClientPublications({ project, publications }: { project: Project; publications: Publication[] }) {
  const [expanded, setExpanded] = useState(false);
  const profile = project.clientUrl && secureUrl(project.clientUrl);
  const region = `publicaciones-${project.id}`;
  const visible = expanded ? publications : publications.slice(0, 4);

  return (
    <div className="client-posts">
      <div className="client-posts-header">
        <h4>{project.client || project.title}</h4>
        <div className="client-posts-actions">
          {profile && <a className="text-link" href={profile} target="_blank" rel="noreferrer">Ver perfil <ArrowUpRight size={15} /></a>}
          {publications.length > 4 && (
            <button type="button" className="button button-outline" aria-controls={region} aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
              {expanded ? 'Mostrar menos' : `Ver las ${publications.length} piezas`}
            </button>
          )}
        </div>
      </div>
      <div className={`posts-row${expanded ? ' posts-row-expanded' : ''}`} id={region} role="region" aria-label={`Publicaciones de ${project.client || project.title}`} tabIndex={0}>
        {visible.map((publication) => <SocialPost key={publication.url} publication={publication} />)}
      </div>
    </div>
  );
}

export function PortfolioPublications() {
  const clients = projects.flatMap((project) => project.publications?.length ? [{ project, publications: project.publications }] : []);
  return (
    <div className="posts">
      <h3>Publicado por <em>los clientes.</em></h3>
      <p className="posts-note">{clients.length
        ? 'Piezas publicadas en redes y enlaces a los originales.'
        : 'Aquí aparecerán las publicaciones reales de cada proyecto y sus enlaces originales.'}</p>
      {clients.length ? clients.map(({ project, publications }) => (
        <ClientPublications key={project.id} project={project} publications={publications} />
      )) : (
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
