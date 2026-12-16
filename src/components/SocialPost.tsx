import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Publication } from '../content';
import { embedUrl } from '../links';
import { asset } from '../media';
import { publicationMedia } from '../projectMedia';
import { ProjectArt } from './ProjectArt';
import { Video } from './Video';

const platformNames = { instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube', vimeo: 'Vimeo', local: 'Vídeo local' };
const instagramWidth = 400;
const instagramHeight = 700;

// A blocked cross-origin frame can fire "load" just like a working frame.
// Wait for a message from this specific Instagram player before covering the local artwork.
function InstagramFrame({ src, title, preview = false, art, label }: {
  src: string; title: string; preview?: boolean; art?: string; label?: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(.35);
  const [loaded, setLoaded] = useState(false);
  const [manual, setManual] = useState(false);
  const visible = loaded || manual;

  useLayoutEffect(() => {
    function receive(event: MessageEvent) {
      if (event.origin === 'https://www.instagram.com' && event.source === player.current?.contentWindow) setLoaded(true);
    }
    window.addEventListener('message', receive);
    return () => window.removeEventListener('message', receive);
  }, []);

  useLayoutEffect(() => {
    const wrapper = frame.current;
    if (preview && wrapper) {
      const resize = () => setScale(wrapper.clientWidth / instagramWidth);
      const observer = new ResizeObserver(resize);
      observer.observe(wrapper);
      resize();
      return () => observer.disconnect();
    }
    const layout = wrapper?.closest<HTMLElement>('.project-media-layout');
    const gallery = wrapper?.closest<HTMLElement>('.project-media');
    const scroll = wrapper?.closest<HTMLElement>('.project-modal-scroll');
    const hero = scroll?.querySelector<HTMLElement>('.project-hero');
    if (!wrapper || !layout || !gallery || !scroll || !hero) return;

    const measure = () => {
      if (!wrapper.clientWidth || !scroll.clientHeight) return;
      const current = layout.querySelector<HTMLElement>('.project-media-card:not([inert]) .project-instagram');
      const chrome = layout.offsetHeight - (current?.offsetHeight ?? 0);
      const style = getComputedStyle(gallery);
      const stacked = style.getPropertyValue('--project-stacked').trim() === '1';
      const padding = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
      const available = scroll.clientHeight - chrome - padding - (stacked ? hero.offsetHeight : 0);
      const maxHeight = parseFloat(style.getPropertyValue('--project-embed-height'));
      // On very short screens, let the modal scroll instead of making the post unreadably small.
      const height = Math.min(maxHeight, Math.max(175, available));
      setScale(Math.min(1, wrapper.clientWidth / instagramWidth, height / instagramHeight));
    };

    const observer = new ResizeObserver(measure);
    for (const element of [wrapper, layout, scroll, hero]) observer.observe(element);
    measure();
    return () => observer.disconnect();
  }, [preview]);

  return (
    <div ref={frame} className={preview ? 'project-sample' : 'project-instagram'}
      style={preview ? undefined : { height: instagramHeight * scale }}
      data-visible={visible} aria-hidden={preview || undefined}>
      {!preview && !visible && (
        <div className="piece-cover">
          {art && <ProjectArt id={art} />}
          <span>{label}</span>
          <button type="button" onClick={() => setManual(true)}>Ver aquí</button>
        </div>
      )}
      <iframe ref={player} src={src} title={title} width={instagramWidth} height={instagramHeight}
        style={{ transform: `${preview ? '' : 'translateX(-50%) '}scale(${scale})` }}
        tabIndex={preview || !visible ? -1 : 0} aria-hidden={!visible || preview}
        scrolling="no" allow="fullscreen; encrypted-media; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin" />
      {manual && !loaded && <button className="piece-back" type="button" onClick={() => setManual(false)}>Volver a portada</button>}
    </div>
  );
}

export function InstagramPreview({ post }: { post: Publication }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const delay = window.setTimeout(() => setReady(true), 450);
    return () => window.clearTimeout(delay);
  }, []);
  const src = embedUrl(post);
  return ready && src ? <InstagramFrame src={src} title="Vista previa del reel" preview /> : null;
}

export function SocialPost({ publication, projectId }: { publication: Publication; projectId: string }) {
  const { thumbnail, video } = publicationMedia(publication);
  const [failed, setFailed] = useState(false);
  const platform = platformNames[publication.platform];
  const local = publication.platform === 'local';
  const embed = embedUrl(publication);
  const instagram = publication.platform === 'instagram';
  const title = publication.kind || platform;
  const vertical = publication.platform === 'tiktok' || (publication.kind && /reel|short|vertical/i.test(publication.kind));
  const embedTitle = `${title} en ${platform}${publication.account ? ` de ${publication.account}` : ''}`;

  return (
    <article className="social-post">
      <header>
        <h4>{instagram && <span className="project-post-icon" aria-hidden="true" />}{instagram && publication.account ? publication.account.replace(/^@/, '') : title}</h4>
        {publication.date && <p className="label">{publication.date}</p>}
        {publication.description && <p>{publication.description}</p>}
      </header>
      {video ? <video className="local-reel" controls playsInline preload="metadata" poster={thumbnail} src={video} aria-label={embedTitle} />
        : thumbnail ? <img src={thumbnail} alt={embedTitle} />
        : local && !publication.unavailable ? <Video source={publication.url} poster={publication.cover} title={title} vertical={Boolean(vertical)} /> : (
        <>
          {embed && !failed ? (
            instagram ? <InstagramFrame src={embed} title={embedTitle} art={projectId} label={title} /> : (
              <iframe
                className={vertical ? 'embed embed-vertical' : 'embed'}
                src={embed}
                loading="lazy"
                title={embedTitle}
                allow="fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                onError={() => setFailed(true)}
              />
            )
          ) : publication.cover && <img loading="lazy" src={asset(publication.cover)} alt={`Portada de ${title}`} />}
          {(!embed || failed) && <p className="project-media-message">Visualización integrada no disponible.</p>}
        </>
      )}
      {publication.metrics?.length ? <dl className="metrics">{publication.metrics.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl> : null}
    </article>
  );
}
