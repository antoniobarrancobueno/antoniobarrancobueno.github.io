import { useId, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Project, ProjectClip, Publication } from '../content';
import { asset } from '../media';
import { SocialPost } from './SocialPost';
import { Video } from './Video';

type Piece =
  | { kind: 'video'; clip: ProjectClip }
  | { kind: 'photo'; src: string; alt: string }
  | { kind: 'publication'; publication: Publication };

function projectPieces(project: Project): Piece[] {
  const pieces: Piece[] = [];
  if (project.video) {
    pieces.push({
      kind: 'video',
      clip: { title: project.title, file: project.video, poster: project.cover, format: project.format },
    });
  }
  for (const clip of project.clips ?? []) pieces.push({ kind: 'video', clip });
  for (const photo of project.photos ?? []) pieces.push({ kind: 'photo', ...photo });
  for (const publication of project.publications ?? []) pieces.push({ kind: 'publication', publication });
  return pieces;
}

export function ProjectMediaCarousel({ project }: { project: Project }) {
  const [index, setIndex] = useState(0);
  const headingId = useId();
  const slideId = useId();
  const pieces = projectPieces(project);
  const active = pieces[index];
  if (!active) return null;

  function move(direction: number) {
    setIndex((current) => (current + direction + pieces.length) % pieces.length);
  }

  return (
    <section className="project-media" aria-labelledby={headingId} aria-roledescription={pieces.length > 1 ? 'carrusel' : undefined}>
      <h3 id={headingId}>Piezas del proyecto</h3>
      <div className="project-media-layout">
        <div className="project-media-slide" id={slideId}>
          <div key={index}>
            {active.kind === 'publication' && <SocialPost publication={active.publication} />}
            {active.kind === 'photo' && <img className="project-media-photo" src={asset(active.src)} alt={active.alt} />}
            {active.kind === 'video' && (
              <figure>
                <Video source={active.clip.file} title={active.clip.title} poster={active.clip.poster} vertical={active.clip.format === 'vertical'} />
                <figcaption>{active.clip.title}</figcaption>
              </figure>
            )}
          </div>
        </div>
        {pieces.length > 1 && (
          <div className="project-media-controls">
            <button type="button" className="icon-button" aria-label="Pieza anterior" aria-controls={slideId} onClick={() => move(-1)}>
              <ArrowLeft size={18} />
            </button>
            <span className="label" role="status">{index + 1} de {pieces.length}</span>
            <button type="button" className="icon-button" aria-label="Pieza siguiente" aria-controls={slideId} onClick={() => move(1)}>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
