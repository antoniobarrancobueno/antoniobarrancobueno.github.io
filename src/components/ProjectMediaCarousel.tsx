import { useCallback, useEffect, useId, useRef, useState, type TouchEvent } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Project, ProjectClip, Publication } from '../content';
import { embedUrl, secureUrl } from '../links';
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

function MediaPiece({ piece }: { piece: Piece }) {
  if (piece.kind === 'publication') return <SocialPost publication={piece.publication} />;
  if (piece.kind === 'photo') return <img className="project-media-photo" src={asset(piece.src)} alt={piece.alt} />;
  const { file, title, poster, format } = piece.clip;
  return (
    <figure>
      <Video source={file} title={title} poster={poster} vertical={format === 'vertical'} />
      <figcaption>{title}</figcaption>
    </figure>
  );
}

export function ProjectMediaCarousel({ project }: { project: Project }) {
  const [{ index, versions }, setPosition] = useState<{ index: number; versions: Record<number, number> }>({ index: 0, versions: {} });
  const region = useRef<HTMLElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const headingId = useId();
  const slideId = useId();
  const pieces = projectPieces(project);
  const count = pieces.length;
  const active = pieces[index];
  const next = (index + 1) % count;
  const nextPiece = pieces[next];
  const shouldPreload = count > 1 && nextPiece?.kind === 'publication' && Boolean(embedUrl(nextPiece.publication));
  const publication = active?.kind === 'publication' ? active.publication : undefined;
  const original = publication && (publication.platform === 'local' ? asset(publication.url) : secureUrl(publication.url));

  const move = useCallback((offset: number, destination?: number) => {
    setPosition((previous) => {
      const { index, versions } = previous;
      const target = destination ?? (index + offset + count) % count;
      if (target === index) return previous;
      return {
        index: target,
        // Remount the outgoing embed if it becomes the next item, so it cannot keep playing offscreen.
        versions: { ...versions, [index]: (versions[index] ?? 0) + 1 },
      };
    });
  }, [count]);

  useEffect(() => {
    const dialog = region.current?.closest('dialog');
    if (!dialog || count < 2) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.target instanceof Element && event.target.closest('video, input, textarea, select, [contenteditable]')) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }

    dialog.addEventListener('keydown', onKeyDown);
    return () => dialog.removeEventListener('keydown', onKeyDown);
  }, [count, move]);

  function swipeStart(event: TouchEvent<HTMLElement>) {
    const start = event.touches.length === 1 ? event.touches[0] : undefined;
    touch.current = start ? { x: start.clientX, y: start.clientY } : null;
  }

  function swipeEnd(event: TouchEvent<HTMLElement>) {
    const start = touch.current;
    touch.current = null;
    const end = event.changedTouches[0];
    if (!start || !end || event.touches.length > 0 || count < 2) return;
    const x = end.clientX - start.x;
    const y = end.clientY - start.y;
    if (Math.abs(x) >= 50 && Math.abs(x) > Math.abs(y)) move(x < 0 ? 1 : -1);
  }

  if (!active) return null;

  return (
    <section
      className="project-media"
      ref={region}
      aria-labelledby={headingId}
      aria-roledescription={count > 1 ? 'carrusel' : undefined}
      onTouchStart={swipeStart}
      onTouchEnd={swipeEnd}
      onTouchCancel={() => { touch.current = null; }}
    >
      <h3 id={headingId} className="sr-only">Piezas del proyecto</h3>
      <div className="project-media-layout" data-navigation={count > 1}>
        <div className="project-media-slide" id={slideId}>
          {(shouldPreload ? [index, next] : [index]).map((pieceIndex) => (
            <div
              key={`${pieceIndex}:${versions[pieceIndex] ?? 0}`}
              className={pieceIndex === index ? 'project-media-card' : 'project-media-card project-media-preload'}
              inert={pieceIndex !== index}
              aria-hidden={pieceIndex !== index || undefined}
            >
              <MediaPiece piece={pieces[pieceIndex]} />
            </div>
          ))}
        </div>
        {count > 1 && (
          <>
            <button type="button" className="icon-button project-piece-previous" aria-label="Pieza anterior" aria-controls={slideId} onClick={() => move(-1)}>
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <div className="project-media-count">
              <span className="label" role="status">{index + 1} / {count}</span>
              <progress className="project-media-progress" value={index + 1} max={count} aria-label="Progreso de las piezas" />
            </div>
            <button type="button" className="icon-button project-piece-next" aria-label="Pieza siguiente" aria-controls={slideId} onClick={() => move(1)}>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </>
        )}
        {original && <a className="text-link project-media-original" href={original} target="_blank" rel="noreferrer">Abrir publicación original <ArrowUpRight size={15} aria-hidden="true" /></a>}
        {count > 1 && (
          <select className="project-media-jump" aria-label="Ir a la pieza" aria-controls={slideId} value="" onChange={(event) => move(0, Number(event.currentTarget.value))}>
            <option value="" disabled>Ir a la pieza…</option>
            {pieces.map((_, pieceIndex) => <option key={pieceIndex} value={pieceIndex}>Pieza {pieceIndex + 1}</option>)}
          </select>
        )}
      </div>
    </section>
  );
}
