import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import type { Publication } from '../content';
import { embedUrl, secureUrl } from '../links';
import { asset } from '../media';
import { Video } from './Video';

const platformNames = { instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube', vimeo: 'Vimeo', local: 'Vídeo local' };

export function SocialPost({ publication }: { publication: Publication }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const platform = platformNames[publication.platform];
  const local = publication.platform === 'local';
  const original = local ? asset(publication.url) : secureUrl(publication.url);
  const embed = embedUrl(publication);
  const title = publication.kind || platform;
  const vertical = publication.platform === 'tiktok' || (publication.kind && /reel|short|vertical/i.test(publication.kind));

  return (
    <article className="social-post">
      <h4>{title}{publication.account && ` · ${publication.account}`}</h4>
      {publication.date && <p className="label">{publication.date}</p>}
      {publication.description && <p>{publication.description}</p>}
      {local && !publication.unavailable ? <Video source={publication.url} poster={publication.cover} title={title} vertical={Boolean(vertical)} /> : (
        <>
          {loaded && embed && !failed ? (
            <iframe
              className={vertical || publication.platform === 'instagram' ? 'embed embed-vertical' : 'embed'}
              src={embed}
              title={`${title} en ${platform}${publication.account ? ` de ${publication.account}` : ''}`}
              allow="fullscreen; encrypted-media; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              onError={() => setFailed(true)}
            />
          ) : publication.cover && <img loading="lazy" src={asset(publication.cover)} alt={`Portada de ${title}`} />}
          {embed && !loaded && <button className="button button-outline" onClick={() => setLoaded(true)}><Play size={15} /> Cargar desde {platform}</button>}
          {embed && !loaded && <small>Al cargar el reproductor, {platform} puede usar cookies y recibir tu dirección IP.</small>}
          {embed && loaded && <button className="text-link" onClick={() => { setLoaded(false); setFailed(false); }}>Ocultar reproductor</button>}
          {(!embed || failed) && <p>Visualización integrada no disponible.</p>}
        </>
      )}
      {publication.metrics?.length ? <dl className="metrics">{publication.metrics.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl> : null}
      {original && <a className="text-link" href={original} target="_blank" rel="noreferrer">Abrir publicación original <ArrowUpRight size={15} /></a>}
    </article>
  );
}
