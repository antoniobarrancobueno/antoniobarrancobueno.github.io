import { useState } from 'react';
import type { Publication } from '../content';
import { embedUrl } from '../links';
import { asset } from '../media';
import { Video } from './Video';

const platformNames = { instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube', vimeo: 'Vimeo', local: 'Vídeo local' };

export function SocialPost({ publication }: { publication: Publication }) {
  const [failed, setFailed] = useState(false);
  const platform = platformNames[publication.platform];
  const local = publication.platform === 'local';
  const embed = embedUrl(publication);
  const instagram = publication.platform === 'instagram';
  const title = publication.kind || platform;
  const vertical = publication.platform === 'tiktok' || (publication.kind && /reel|short|vertical/i.test(publication.kind));

  return (
    <article className="social-post">
      <header>
        <h4>{title}{publication.account && ` · ${publication.account}`}</h4>
        {publication.date && <p className="label">{publication.date}</p>}
        {publication.description && <p>{publication.description}</p>}
      </header>
      {local && !publication.unavailable ? <Video source={publication.url} poster={publication.cover} title={title} vertical={Boolean(vertical)} /> : (
        <>
          {embed && !failed ? (
            <div className={instagram ? 'project-instagram' : undefined}>
              <iframe
                className={vertical ? 'embed embed-vertical' : 'embed'}
                src={embed}
                loading="lazy"
                scrolling={instagram ? 'no' : undefined}
                title={`${title} en ${platform}${publication.account ? ` de ${publication.account}` : ''}`}
                allow="fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                onError={() => setFailed(true)}
              />
            </div>
          ) : publication.cover && <img loading="lazy" src={asset(publication.cover)} alt={`Portada de ${title}`} />}
          {(!embed || failed) && <p className="project-media-message">Visualización integrada no disponible.</p>}
        </>
      )}
      {publication.metrics?.length ? <dl className="metrics">{publication.metrics.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl> : null}
    </article>
  );
}
