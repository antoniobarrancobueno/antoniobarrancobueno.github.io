import { useLayoutEffect, useRef, useState } from 'react';
import type { Publication } from '../content';
import { embedUrl } from '../links';
import { asset } from '../media';
import { Video } from './Video';

const platformNames = { instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube', vimeo: 'Vimeo', local: 'Vídeo local' };
const instagramWidth = 400;
const instagramHeight = 700;

function InstagramEmbed({ src, title, onError }: { src: string; title: string; onError: () => void }) {
  const frame = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.35);
  const [loaded, setLoaded] = useState(false);

  useLayoutEffect(() => {
    const wrapper = frame.current;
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
  }, []);

  return (
    <div className="project-instagram" ref={frame} style={{ height: instagramHeight * scale }} aria-busy={!loaded}>
      {!loaded && <span className="project-embed-loading">Cargando…</span>}
      <iframe
        src={src}
        title={title}
        width={instagramWidth}
        height={instagramHeight}
        style={{ transform: `translateX(-50%) scale(${scale})` }}
        loading="lazy"
        scrolling="no"
        allow="fullscreen; encrypted-media; picture-in-picture"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        onLoad={() => setLoaded(true)}
        onError={onError}
      />
    </div>
  );
}

export function SocialPost({ publication }: { publication: Publication }) {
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
      {local && !publication.unavailable ? <Video source={publication.url} poster={publication.cover} title={title} vertical={Boolean(vertical)} /> : (
        <>
          {embed && !failed ? (
            instagram ? <InstagramEmbed src={embed} title={embedTitle} onError={() => setFailed(true)} /> : (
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
